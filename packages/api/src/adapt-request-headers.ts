import type {
  HeadersMap,
} from "@atproto/xrpc";

export function adaptRequestHeaders(
  headers: HeadersMap | undefined,
): Headers {
  const result = new Headers();

  if (headers === undefined) {
    return result;
  }

  for (const [name, value] of Object.entries(
    headers,
  )) {
    if (value !== undefined) {
      result.set(name, value);
    }
  }

  return result;
}