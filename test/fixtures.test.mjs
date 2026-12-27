import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { test } from 'node:test'
import { createTeleonomy, TeleonomyError } from '@teleonomy/sdk'

// The same cases run in every language's SDK, against a real HTTP server.
const { token, cases } = JSON.parse(readFileSync('http-fixtures.json', 'utf8'))
const index = JSON.parse(readFileSync('operations.json', 'utf8'))

for (const c of cases) {
  test(c.name, async t => {
    const seen = []
    const server = createServer(async (request, response) => {
      let body = ''
      for await (const chunk of request) body += chunk
      const url = new URL(request.url, 'http://local')
      seen.push({
        method: request.method, path: url.pathname, query: Object.fromEntries(url.searchParams),
        ...(body ? { json: JSON.parse(body) } : {}), authorization: request.headers.authorization,
      })
      const { status, json, text, location, drop } = c.exchanges[seen.length - 1]?.respond ?? { status: 500 }
      if (drop) return request.socket.destroy()
      response.writeHead(status, { ...(json && { 'content-type': 'application/json' }), ...(location && { location }) })
      response.end(json ? JSON.stringify(json) : text)
    })
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    t.after(() => { server.closeAllConnections(); server.close() })

    const tel = createTeleonomy({ token, baseUrl: `http://127.0.0.1:${server.address().port}` })
    const [group, method] = index[c.operation].symbol.split('.')
    const args = [...c.path, ...(c.body ? [c.body] : []), c.query ?? {}]
    const call = async () => tel[group][method + (c.mode === 'all' ? 'All' : '')](...args)
    if (c.expect.refused) await assert.rejects(call, TypeError)
    else if (c.expect.error) {
      await assert.rejects(call, error => {
        assert.ok(error instanceof TeleonomyError)
        for (const [key, value] of Object.entries(c.expect.error)) assert.deepEqual(error[key], value, key)
        return true
      })
    } else assert.deepEqual(await call(), c.expect.items ?? c.expect.result)
    assert.deepEqual(seen, c.exchanges.map(e => ({ ...e.request, authorization: `Bearer ${token}` })))
  })
}
