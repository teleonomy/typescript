import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { parse } from 'yaml'
import { createTeleonomy, TeleonomyError } from '@teleonomy/sdk'

const api = parse(readFileSync('openapi.yaml', 'utf8'))
const index = JSON.parse(readFileSync('operations.json', 'utf8'))

test('each public operation targets its documented method, path, query and body', async () => {
  const seen = []
  const tel = createTeleonomy({ token: 'fixture', fetch: async request => {
    seen.push(request)
    return Response.json({})
  } })
  for (const [path, item] of Object.entries(api.paths)) {
    for (const [verb, op] of Object.entries(item)) {
      const id = op.operationId
      const [group, method] = index[id].symbol.split('.')
      const args = [...path.matchAll(/\{(\w+)\}/g)].map(m => m[1] + '_id')
      const body = { example: 'test' }
      if (op.requestBody) args.push(body)
      const query = Object.fromEntries((op.parameters ?? []).filter(p => p.in === 'query').map(p => [p.name, 'value']))
      await tel[group][method](...args, query)
      const request = seen.at(-1)
      assert.equal(request.method, verb.toUpperCase(), id)
      assert.equal(request.redirect, 'error')
      const url = new URL(request.url)
      assert.equal(url.origin, 'https://api.teleonomy.com')
      assert.equal(url.pathname, path.replace(/\{(\w+)\}/g, '$1_id'), id)
      assert.deepEqual(Object.fromEntries(url.searchParams), query, id)
      assert.equal(request.headers.get('Authorization'), 'Bearer fixture')
      if (op.requestBody) assert.deepEqual(await request.json(), body)
    }
  }
  const alpha = Object.values(index).filter(o => o.stage === 'alpha')
  assert.equal(alpha.filter(o => o.symbol.startsWith('functions.')).length, 10)
  assert.equal(alpha.filter(o => o.symbol.startsWith('skills.')).length, 7)
  assert.equal(alpha.filter(o => o.symbol.startsWith('agentConfig.')).length, 2)
  assert.equal(seen.length, Object.keys(index).length)
  for (const name of ['templates', 'installations', 'channels']) assert.equal(tel[name], undefined)
})

test('preserves query options, opaque cursors, order and empty pages', async () => {
  const tel = createTeleonomy({ fetch: async request => {
    const q = new URL(request.url).searchParams
    assert.equal(q.get('showDeleted'), 'false')
    assert.equal(q.get('pageSize'), '2')
    switch (q.get('pageToken')) {
      case null: return Response.json({ machines: [{ name: 'first' }], nextPageToken: 'a+/=' })
      case 'a+/=': return Response.json({ machines: [{ name: 'second' }], nextPageToken: 'end' })
      case 'end': return Response.json({})
      default: throw new Error('wrong cursor')
    }
  } })
  assert.deepEqual(await tel.machines.listAll('p', { pageSize: 2, showDeleted: false }), [{ name: 'first' }, { name: 'second' }])
})

test('rejects repeated cursors and stops on cancellation', async () => {
  let attempts = 0
  const tel = createTeleonomy({ fetch: async () => {
    attempts++
    return Response.json({ nextPageToken: 'repeat' })
  } })
  await assert.rejects(tel.machines.listAll('p'), { code: 'invalid_response' })
  await assert.rejects(tel.machines.listAll('p', { signal: AbortSignal.abort() }), { name: 'AbortError' })
  assert.equal(attempts, 2)
})

test('reports API errors and never retries uncertain writes', async () => {
  let calls = 0
  const tel = createTeleonomy({ fetch: async () => {
    calls++
    if (calls === 1) return Response.json({ error: { code: 'denied', message: 'No access' } }, { status: 403 })
    throw new TypeError('connection lost')
  } })
  await assert.rejects(tel.identities.createManaged('p'), e =>
    e instanceof TeleonomyError && e.status === 403 && e.code === 'denied' && e.message === 'No access')
  await assert.rejects(tel.machines.create('p', {}), { code: 'network_error' })
  assert.equal(calls, 2)
})

test('validates API origin, resource IDs and response bodies', async () => {
  assert.throws(() => createTeleonomy({ baseUrl: 'http://remote.example' }))
  const tel = createTeleonomy({ fetch: async () => new Response(null, { status: 204 }) })
  await assert.rejects(tel.machines.get('p', '../other'), TypeError)
  await assert.rejects(tel.machines.get('p', 'm'), { code: 'invalid_response' })
  assert.deepEqual(await tel.identities.deleteManaged('p', 'i'), {})
  const invalid = createTeleonomy({ fetch: async () => new Response('{') })
  await assert.rejects(invalid.machines.list('p'), { code: 'invalid_response' })
})

test('iterates on demand, stops after a match and supports cancellation within a page', async () => {
  let calls = 0
  const tel = createTeleonomy({ fetch: async () => {
    calls++
    return Response.json({ machines: [{ name: 'a' }, { name: 'b' }], nextPageToken: 'more' })
  } })
  const stream = tel.machines.listItems('p')
  assert.equal(calls, 0)
  for await (const machine of stream) {
    assert.equal(machine.name, 'a')
    break
  }
  assert.equal(calls, 1)
  const controller = new AbortController()
  const second = tel.machines.listItems('p', { signal: controller.signal })
  await second.next()
  controller.abort()
  await assert.rejects(second.next(), { name: 'AbortError' })
  assert.equal(calls, 2)
})

test('invalid collections and nonstring cursors reject instead of returning partial results', async () => {
  for (const page of [{ machines: 'wrong' }, { nextPageToken: 2 }]) {
    const tel = createTeleonomy({ fetch: async () => Response.json(page) })
    await assert.rejects(tel.machines.listAll('p'), { code: 'invalid_response' })
  }
})

test('a token authenticates the selected API origin and never selects it', async () => {
  const seen = []
  const fetch = async request => {
    seen.push([new URL(request.url).origin, request.headers.get('Authorization')])
    return Response.json({})
  }
  for (const baseUrl of [undefined, 'https://api.example.test']) {
    await createTeleonomy({ baseUrl, token: 'fixture', fetch }).machines.list('prj_test')
  }
  assert.deepEqual(seen, [
    ['https://api.teleonomy.com', 'Bearer fixture'],
    ['https://api.example.test', 'Bearer fixture'],
  ])
})
