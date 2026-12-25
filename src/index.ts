import createClient from 'openapi-fetch'
import type { paths } from './schema.js'
import { resources } from './resources.js'

export type { paths, components, operations } from './schema.js'
export { TeleonomyError } from './errors.js'
export type { ListOptions, AllPagesOptions } from './pages.js'

export interface Options {
  token?: string
  baseUrl?: string
  fetch?: (request: Request) => Promise<Response>
}

export function createTeleonomy({ token, baseUrl = 'https://api.teleonomy.com', fetch }: Options = {}) {
  const url = new URL(baseUrl)
  if (url.pathname !== '/' || url.search || url.hash || url.username || url.password ||
      !(url.protocol === 'https:' || (url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)))) {
    throw new TypeError('Expected an HTTPS API origin or local HTTP server.')
  }
  const http = createClient<paths>({
    baseUrl: url.origin,
    fetch,
    redirect: 'error',
    headers: token ? { Authorization: 'Bearer ' + token } : {},
  })
  return { http, ...resources(http) }
}

export type Teleonomy = ReturnType<typeof createTeleonomy>
