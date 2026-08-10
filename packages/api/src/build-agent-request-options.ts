import type {
  AgentRequestOptions,
  AgentFetchHandler,
} from "./bluesky-fetch.js";

export function buildAgentRequestOptions(
  options: AgentRequestOptions = {},
  globalHeaders: ReadonlyMap<
    string,
    string
  >,
  fetchHandler: AgentFetchHandler,
): AgentRequestOptions {
  const headers = new Headers(
    options.headers,
  );

  for (const [name, value] of globalHeaders) {
    headers.set(name, value);
  }

  return {
    ...options,
    headers,
    fetchHandler,
  };
}