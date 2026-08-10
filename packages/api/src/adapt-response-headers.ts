import type {
  HeadersMap,
} from "@atproto/xrpc";

export function adaptResponseHeaders(
  headers: Headers,
): HeadersMap {
  return Object.fromEntries(
    headers.entries(),
  );
}