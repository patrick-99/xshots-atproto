import {
  Lexicons,
  ValidationError,
  jsonToLex,
} from "@atproto/lexicon";

import type {
  LexiconDoc,
} from "@atproto/lexicon";

import {
  handlers,
} from "./handlers.js";

import {
  XRPCError,
  XRPCInvalidResponseError,
  XRPCResponse,
  httpResponseCodeToEnum,
} from "@atproto/xrpc";

import type {
  CallOptions,
  FetchHandler,
  FetchHandlerOptions,
} from "@atproto/xrpc";

import {
  type AgentFetchHandler,
  AgentRequestError,
} from "./bluesky-fetch.js";

import type {
  OperationMap,
  OperationResponse,
} from "./operation-handler.ts";

import {
  adaptCallOptions,
} from "./adapt-call-options.js";

import {
  adaptResponseHeaders,
} from "./adapt-response-headers.js";

import {
  buildAgentRequestOptions,
} from "./build-agent-request-options.js";

export type OrvalFetchHandlerOptions =
  | AgentFetchHandler
  | FetchHandler
  | FetchHandlerOptions;

export function normalizeFetchHandler(
  options: OrvalFetchHandlerOptions,
): AgentFetchHandler {
  if (typeof options === "function") {
    // Called with a full URL, see agentFetch.
    return options as AgentFetchHandler;
  }

  if (
    typeof options === "string" ||
    options instanceof URL
  ) {
    const service = new URL(
      options.toString(),
    );

    return (
      input,
      init,
    ) => {
      const url = new URL(
        input.toString(),
        service,
      );

      return fetch(
        url,
        init,
      );
    };
  }

  const fetchImpl =
    options.fetch ??
    globalThis.fetch;

  return (
    input,
    init,
  ) => {
    const service =
      typeof options.service === "function"
        ? options.service()
        : options.service;

    const url = new URL(
      input.toString(),
      service,
    );

    const headers =
      new Headers(init?.headers);

    for (
      const [key, getter]
      of Object.entries(
        options.headers ?? {},
      )
    ) {
      const value =
        typeof getter === "function"
          ? getter()
          : getter;

      if (value == null) {
        headers.delete(key);
      } else {
        headers.set(
          key,
          value,
        );
      }
    }

    return fetchImpl(
      url,
      {
        ...init,
        headers,
      },
    );
  };
}

export class OrvalClient {
  protected readonly headers = new Map<string, string>();

  protected readonly baseUrl: string;

  public readonly lex: Lexicons;

  private readonly fetchHandler: AgentFetchHandler;

  private readonly handlers: OperationMap;

  constructor(
    fetchHandlerOptions: OrvalFetchHandlerOptions,
    lexicons:
      | Lexicons
      | Iterable<LexiconDoc>,
    baseUrl: string | URL,
  ) {
    this.fetchHandler =
      normalizeFetchHandler(
        fetchHandlerOptions,
      );

    this.baseUrl = baseUrl.toString();

    this.lex =
      lexicons instanceof Lexicons
        ? lexicons
        : new Lexicons(lexicons);

    this.handlers = handlers;
  }

  setHeader(
    key: string,
    value: string,
  ): void {
    this.headers.set(
      key.toLowerCase(),
      value,
    );
  }

  unsetHeader(key: string): void {
    this.headers.delete(
      key.toLowerCase(),
    );
  }

  clearHeaders(): void {
    this.headers.clear();
  }

  async call(
    methodNsid: string,
    params?: unknown,
    input?: unknown,
    options?: CallOptions,
  ): Promise<XRPCResponse> {
    const definition =
      this.lex.getDefOrThrow(
        methodNsid,
      );

    if (
      definition.type !== "query" &&
      definition.type !== "procedure"
    ) {
      throw new TypeError(
        `Invalid lexicon: ${methodNsid}. ` +
          "Must be a query or procedure.",
      );
    }

    const handler =
      this.handlers[methodNsid];

    if (handler === undefined) {
      throw new TypeError(
        `Unsupported Lexicon operation: ${methodNsid}`,
      );
    }

    try {
      const callOptions =
        adaptCallOptions(options);

      const requestOptions =
        buildAgentRequestOptions(
          callOptions,
          this.headers,
          this.fetchHandler,
          this.baseUrl,
        );

      const response = decodeJsonResponse(
        await handler(
          params,
          input,
          requestOptions,
        ),
      );

      this.validateResponse(
        methodNsid,
        response,
      );

      return new XRPCResponse(
        response.data,
        adaptResponseHeaders(
          response.headers,
        ),
      );
    } catch (error) {
      throw adaptXrpcError(error);
    }
  }

  private validateResponse(
    methodNsid: string,
    response: unknown,
  ): asserts response is OperationResponse {
    if (
      typeof response !== "object" || response === null
    ) {
      throw new TypeError(
        `Invalid response for '${methodNsid}': expected an object`,
      );
    }

    if (!("data" in response)) {
      throw new TypeError(
        `Invalid response for '${methodNsid}': missing data`,
      );
    }

    if (
      !("status" in response) || typeof response.status !== "number"
    ) {
      throw new TypeError(
        `Invalid response for '${methodNsid}': invalid status`,
      );
    }

    if (
      !("headers" in response) ||
      !(response.headers instanceof Headers)
    ) {
      throw new TypeError(
        `Invalid response for '${methodNsid}': invalid headers`,
      );
    }

    try {
      this.lex.assertValidXrpcOutput(
        methodNsid,
        response.data,
      );
    } catch (error) {
      if (error instanceof ValidationError) {
        throw new XRPCInvalidResponseError(
          methodNsid,
          error,
          response.data,
        );
      }

      throw error;
    }
  }
}

// Lexicon validation expects BlobRef and CID instances, not their JSON form.
// Binary and text bodies must be left untouched.
function decodeJsonResponse(
  response: OperationResponse,
): OperationResponse {
  const contentType =
    response?.headers?.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return response;
  }

  return {
    ...response,
    data: jsonToLex(
      response.data as Parameters<typeof jsonToLex>[0],
    ),
  };
}

function adaptXrpcError(
  error: unknown,
): XRPCError {
  if (
    error instanceof AgentRequestError
  ) {
    return new XRPCError(
      httpResponseCodeToEnum(
        error.status,
      ),
      error.error,
      error.message,
      adaptResponseHeaders(
        error.headers,
      ),
    );
  }

  return XRPCError.from(error);
}
