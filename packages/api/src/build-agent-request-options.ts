import type {
  AgentRequestOptions,
  AgentFetchHandler,
} from "./bluesky-fetch.js";

// The generated procedures spread these headers after their own
// `'Content-Type'` default. Spreading a Headers instance yields nothing, and a
// lowercase `content-type` would be merged with the default, not replace it.
function toPlainHeaders(
  headers: Headers,
): Record<string, string> {
  const result: Record<string, string> = {};

  headers.forEach((value, name) => {
    result[
      name === "content-type" ? "Content-Type" : name
    ] = value;
  });

  return result;
}

export function buildAgentRequestOptions(
  options: AgentRequestOptions,
  globalHeaders: ReadonlyMap<
    string,
    string
  >,
  fetchHandler: AgentFetchHandler,
  baseUrl: string,
): AgentRequestOptions {
  const headers = new Headers(
    options.headers,
  );

  for (const [name, value] of globalHeaders) {
    headers.set(name, value);
  }

  return {
    ...options,
    headers: toPlainHeaders(headers),
    fetchHandler,
    baseUrl,
  };
}
