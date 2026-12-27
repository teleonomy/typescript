import { readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import openapiTS, { astToString } from 'openapi-typescript'
import { parse } from 'yaml'

const source = await readFile('openapi.yaml', 'utf8')
const spec = parse(source)
if (spec.servers?.length !== 1 || spec.servers[0].url !== 'https://api.teleonomy.com') {
  throw new Error('Expected the public Teleonomy API specification')
}
const digest = createHash('sha256').update(source).digest('hex')
const schemas = spec.components.schemas
const reference = [
  '# Teleonomy JavaScript and TypeScript reference', '',
  'OpenAPI SHA-256: `' + digest + '`', '',
  'Methods return promises. Pass path IDs in order, then the JSON body when shown, then query options and an optional signal. Errors are TeleonomyError or cancellation.', '',
  '| Method | HTTP | Result | Operation ID |', '|---|---|---|---|',
]
const services = {
  Functions: 'functions', Skill: 'skills', AgentConfig: 'agentConfig',
  Auth: 'auth', Billing: 'billing', Credential: 'credentials', EnvironmentVariable: 'environmentVariables',
  Identity: 'identities', ManagedIdentity: 'identities', Machine: 'machines', NetworkPolicy: 'networkPolicy',
  Organization: 'organizations', Project: 'projects', Provider: 'providers', Session: 'sessions',
  SshKey: 'sshKeys', Token: 'tokens', Usage: 'usage', Volume: 'volumes',
}
const lower = value => value[0].toLowerCase() + value.slice(1)
const names = {
  CreateFunction: 'create', GetFunction: 'get', UpdateFunction: 'update', DeleteFunction: 'delete',
  CallFunction: 'call', InvokeFunction: 'invoke',
  GetIdentity: 'get', CreateManagedIdentity: 'createManaged', DeleteManagedIdentity: 'deleteManaged' }
const index = {}
const groups = new Map()
const ids = new Set()
const quote = JSON.stringify
const model = schema => {
  const name = schema?.$ref?.split('/').pop()
  if (!schemas[name]) throw new Error('Unsupported schema ' + quote(schema))
  return name
}
for (const [path, item] of Object.entries(spec.paths)) {
  for (const [verb, op] of Object.entries(item)) {
    const id = op.operationId
    if (!id || ids.has(id)) throw new Error('Missing or duplicate operation ID at ' + path)
    ids.add(id)
    const [, service, rpc] = id.match(/\.([A-Za-z]+)Service\.([A-Za-z0-9]+)$/) ?? []
    const group = services[service]
    if (!group) throw new Error('Choose a public namespace for ' + id)
    const standard = ['Get', 'List', 'Create', 'Update', 'Delete', 'Start', 'Stop', 'Wake', 'Suspend', 'Expunge', 'Undelete', 'Revoke']
      .find(action => rpc === action + service || (action === 'List' && rpc.startsWith('List') && lower(rpc.slice(4)) === group))
    const method = names[rpc] ?? lower(standard ?? rpc)
    if (!groups.has(group)) groups.set(group, new Map())
    const methods = groups.get(group)
    const parameters = op.parameters ?? []
    const keys = [...path.matchAll(/\{(\w+)\}/g)].map(match => match[1])
    const variable = key => key === 'function' ? 'functionId' : key
    const query = parameters.filter(p => p.in === 'query')
    const hasQuery = query.length > 0
    const input = op.requestBody?.content['application/json'].schema
    const body = input && (input.title ?? model(input))
    const result = model(op.responses['200'].content['application/json'].schema)
    const resultType = 'Schema[' + quote(result) + ']'
    const args = keys.map(key => variable(key) + ': string')
    const members = []
    if (body) {
      args.push('body: NonNullable<operations[' + quote(id) + ']["requestBody"]>["content"]["application/json"]')
      members.push('body')
    }
    const parameterType = 'operations[' + quote(id) + ']["parameters"]["query"]'
    const options = hasQuery ? ('NonNullable<' + parameterType + '> & Options') : 'Options'
    const init = query.some(p => p.required) ? '' : ' = {}'
    const params = keys.length ? ['path: { ' + keys.map(k => k + ': segment(' + variable(k) + ')').join(', ') + ' }'] : []
    if (hasQuery) params.push('query')
    if (params.length) members.push('params: { ' + params.join(', ') + ' }')
    members.push('signal')
    const request = 'http.' + verb.toUpperCase() + '(' + quote(path) + ', { ' + members.join(', ') + ' })'
    const empty = Object.keys(schemas[result].properties ?? {}).length === 0 ? ', {}' : ''
    index[id] = { method: verb.toUpperCase(), path, symbol: group + '.' + method }
    const alpha = op['x-teleonomy-stage'] === 'alpha'
    if (alpha) index[id].stage = 'alpha'
    const signature = [...args, 'options: ' + options + init].join(', ')
    const signatureDoc = [...keys.map(variable), ...(body ? ['body: ' + body.split('.').pop()] : []), init ? 'options?' : 'options'].join(', ')
    const add = (symbol, code) => {
      if (methods.has(symbol)) throw new Error('Duplicate SDK method ' + group + '.' + symbol)
      methods.set(symbol, code)
    }
    add(method, `    /** ${alpha ? 'Alpha. Requires an enabled deployment. ' : ''}${op.summary.replaceAll('*/', '* /')} */
    ${method}: async (${signature}): Promise<${resultType}> => {
      const { signal${hasQuery ? ', ...query' : ''} } = options
      return unwrap(${request}${empty})
    },`)
    reference.push('| `' + group + '.' + method + '(' + signatureDoc + ')` | `' + verb.toUpperCase() + ' ' + path + '` | `' + result + '` | `' + id + '`' + (alpha ? ' (alpha)' : '') + ' |')
    const props = schemas[result].properties
    if (props?.nextPageToken && query.some(p => p.name === 'pageToken')) {
      const lists = Object.keys(props).filter(key => props[key].type === 'array')
      if (lists.length !== 1) throw new Error('Choose a page collection for ' + id)
      const field = lists[0]
      const allArgs = [...args, 'options: Omit<' + options + ', "pageToken">' + init].join(', ')
      const call = [...keys.map(variable), '{ ...options, ...page }'].join(', ')
      const iterator = method + 'Items'
      add(iterator, `    ${iterator}: (${allArgs}) => iterateItems(async page => {
      const result = await ${group}.${method}(${call})
      return { items: result.${field}, nextPageToken: result.nextPageToken }
    }, options),`)
      add(method + 'All', `    ${method}All: (${allArgs}) => collectPages(${group}.${iterator}(${[...keys.map(variable), 'options'].join(', ')})),`)
      reference.push('| `' + group + '.' + iterator + '(' + signatureDoc + ')` | Paginated helper | Async iterable of ' + field + ' | |')
      reference.push('| `' + group + '.' + method + 'All(' + signatureDoc + ')` | Paginated helper | Array of all ' + field + ' | |')
    }
  }
}
const declarations = [...groups].map(([group, methods]) => '  const ' + group + ' = {\n' + [...methods.values()].join('\n') + '\n  }')
const generated = `// Generated from the public OpenAPI contract by scripts/generate.mjs.
import type { Client } from 'openapi-fetch'
import type { components, paths, operations } from './schema.js'
import { unwrap } from './errors.js'
import { collectPages, iterateItems } from './pages.js'

type Schema = components['schemas']
type Options = { signal?: AbortSignal }

function segment(value: string) {
  if (!value || value === '.' || value === '..' || /[\\\\/?#]/.test(value)) throw new TypeError('Expected a resource ID')
  return value
}

export function resources(http: Client<paths>) {
${declarations.join('\n')}
  return { ${[...groups.keys()].join(', ')} }
}
`
await writeFile('src/schema.ts', astToString(await openapiTS(spec)))
await writeFile('src/resources.ts', generated)
await writeFile('operations.json', JSON.stringify(index, null, 2) + '\n')
await writeFile('REFERENCE.md', reference.join('\n') + '\n')
console.log('Generated', ids.size, 'public operations')
