import type {
  FetchHandler,
  FetchHandlerObject,
  FetchHandlerOptions,
  Gettable,
} from '@atproto/xrpc'

// Kept apart from agent.ts: the generated client needs it too, and importing it
// from there would create an import cycle.
function get<T>(value: Gettable<T>): T {
  return typeof value === 'function' ? (value as () => T)() : value
}

function gettableTtoURL(value: Gettable<string | URL>): URL {
  const resolved = get(value)
  return resolved instanceof URL ? resolved : new URL(resolved)
}

export function buildBaseUrl(
  options: FetchHandler | FetchHandlerObject | FetchHandlerOptions,
): URL {
  if (typeof options === 'object' && 'service' in options)
    return gettableTtoURL(options.service)
  if (typeof options === 'function') {
    throw new TypeError(
      'XrpcDispatcher not able to define base URL for fetch calls.',
    )
  }
  return new URL(options.toString())
}
