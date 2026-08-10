import type {
  CallOptions,
} from "@atproto/xrpc";

import type {
  AgentRequestOptions,
} from "./bluesky-fetch.js";

import {
  adaptRequestHeaders,
} from "./adapt-request-headers.js";

export function adaptCallOptions(
  options: CallOptions | undefined,
): AgentRequestOptions {
  const headers = adaptRequestHeaders(
    options?.headers,
  );

  return {
    headers,

    ...(options?.signal !== undefined
      ? {
          signal: options.signal,
        }
      : {}),
  };
}
