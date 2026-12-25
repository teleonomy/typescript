import { TeleonomyError } from './errors.js'

export type ListOptions = {
  pageSize?: number
  pageToken?: string
  signal?: AbortSignal
}

export type AllPagesOptions = Omit<ListOptions, 'pageToken'>

// The server owns its cursors. Reject a repeated cursor rather than looping
// indefinitely or returning an apparently complete list.
export async function* iterateItems<T>(
  load: (options: ListOptions) => Promise<{ items?: T[]; nextPageToken?: string }>,
  options: AllPagesOptions = {},
): AsyncGenerator<T> {
  const seen = new Set<string>()
  let pageToken: string | undefined
  do {
    options.signal?.throwIfAborted()
    const page = await load({ ...options, pageToken })
    options.signal?.throwIfAborted()
    if ((page.items !== undefined && !Array.isArray(page.items)) ||
        (page.nextPageToken !== undefined && typeof page.nextPageToken !== 'string')) {
      throw new TeleonomyError(0, 'invalid_response', 'Invalid page collection or cursor.')
    }
    for (const item of page.items ?? []) {
      options.signal?.throwIfAborted()
      yield item
    }
    pageToken = page.nextPageToken
    if (pageToken) {
      if (seen.has(pageToken)) throw new TeleonomyError(0, 'invalid_response', 'The service returned a repeated page token.')
      seen.add(pageToken)
    }
  } while (pageToken)
}

export async function collectPages<T>(source: AsyncIterable<T>): Promise<T[]> {
  const items: T[] = []
  for await (const item of source) items.push(item)
  return items
}
