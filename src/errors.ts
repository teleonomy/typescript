// Resource methods share this contract. The low-level http client keeps
// openapi-fetch's response and error types.
export class TeleonomyError extends Error {
  // Zero when the transport or JSON parser rejected without a Response.
  readonly status: number
  readonly code: string
  // What a caller needs to act on some codes, such as the run that RUN_NOT_FINISHED names. Empty for the others.
  readonly metadata: Readonly<Record<string, string>>

  constructor(status: number, code: string, message: string, options?: ErrorOptions & { metadata?: Record<string, string> }) {
    super(message, options)
    this.name = 'TeleonomyError'
    this.status = status
    this.code = code
    this.metadata = options?.metadata ?? {}
  }
}

const timeout = ['timeout', 'The request timed out.'] as const
const unavailable = ['service_unavailable', 'The service is temporarily unavailable.'] as const
const defaults: Partial<Record<number, readonly [string, string]>> = {
  400: ['invalid_argument', 'The request was invalid.'],
  401: ['unauthenticated', 'Sign in to continue.'],
  403: ['permission_denied', 'You do not have permission to do this.'],
  404: ['not_found', 'The requested resource was not found.'],
  408: timeout,
  409: ['conflict', 'The request conflicts with the current resource state.'],
  429: ['rate_limited', 'Too many requests. Try again later.'],
  500: ['internal', 'The service encountered an internal error.'],
  502: unavailable,
  503: unavailable,
  504: timeout,
}

function nonblank(value: unknown) {
  return typeof value === 'string' && value.trim() ? value : undefined
}

function strings(value: unknown): Record<string, string> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return {}
  return Object.fromEntries(Object.entries(value).filter(([, v]) => typeof v === 'string'))
}

// The control API sends {error: {code, message, metadata}}. A proxy can send plain
// text or HTML instead. Never use that body as a user-facing message.
function httpError(status: number, body: unknown) {
  const detail = (body as { error?: { code?: unknown; message?: unknown; metadata?: unknown } } | null)?.error
  const [code, message] = defaults[status] ?? ['unknown', `Request failed (HTTP ${status}).`]
  return new TeleonomyError(status, nonblank(detail?.code) ?? code, nonblank(detail?.message) ?? message, { metadata: strings(detail?.metadata) })
}

function invalidResponse(status: number, cause?: unknown) {
  return new TeleonomyError(status, 'invalid_response', 'The service returned an invalid response.', { cause })
}

function rethrow(cause: unknown): never {
  if (cause instanceof TeleonomyError) throw cause
  const name = (cause as { name?: unknown } | null)?.name
  if (name === 'AbortError') throw cause
  if (name === 'TimeoutError') throw new TeleonomyError(0, ...timeout, { cause })
  if (name === 'SyntaxError') throw invalidResponse(0, cause)
  // Do not turn an unrelated exception from client middleware into a retryable failure.
  if (name !== 'TypeError' && name !== 'NetworkError' && name !== 'Error') throw cause
  throw new TeleonomyError(0, 'network_error', 'Could not reach the service.', { cause })
}

// Every current resource method returns a JSON object. Only methods whose
// schema describes an empty object supply a fallback for a missing body.
export async function unwrap<T>(call: Promise<{ data?: T; error?: unknown; response: Response }>, empty?: NoInfer<T>): Promise<T> {
  const { data, error, response } = await call.catch(rethrow)
  if (!response.ok) throw httpError(response.status, error)
  if (data === undefined && empty !== undefined) return empty
  if (data === null || typeof data !== 'object' || Array.isArray(data)) throw invalidResponse(response.status)
  return data
}
