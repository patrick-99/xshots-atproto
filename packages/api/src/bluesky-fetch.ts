export type AgentFetchHandler = (
  input: string,
  init: RequestInit,
) => Promise<Response>;

export interface AgentRequestOptions
  extends RequestInit {
  readonly baseUrl?: string;
  readonly fetchHandler?: AgentFetchHandler;
}

export interface AgentRequestOptions extends RequestInit {
  readonly baseUrl?: string;
}

export interface AgentResponse<T = unknown> {
  readonly data: T;
  readonly status: number;
  readonly headers: Headers;
}

export interface XrpcErrorData {
  readonly error?: string | undefined;
  readonly message?: string | undefined;
  readonly [key: string]: unknown;
}

export async function agentFetch<T>(
  url: string,
  options: AgentRequestOptions = {},
): Promise<T> {
  const {
    // TODO : passer le chemin configuré dans .env via "options"
    baseUrl = "https://localhost:3000",
    fetchHandler = globalThis.fetch,
    headers,
    ...requestInit
  } = options;

  const response = await fetchHandler(
    `${baseUrl}${url}`,
    {
      ...requestInit,
      headers: new Headers(headers),
    },
  );

  const data = await parseResponseBody(response);

  const result: AgentResponse<unknown> = {
    data,
    status: response.status,
    headers: response.headers,
  };

  if (!response.ok) {
    throw new AgentRequestError(result);
  }

  return result as T;
}

function getXrpcErrorData(
  data: unknown,
): XrpcErrorData | undefined {
  if (
    typeof data !== "object" ||
    data === null ||
    Array.isArray(data)
  ) {
    return undefined;
  }

  const value = data as Record<string, unknown>;

  return {
    ...value,
    error:
      typeof value.error === "string"
        ? value.error
        : undefined,
    message:
      typeof value.message === "string"
        ? value.message
        : undefined,
  };
}

async function parseResponseBody(
  response: Response,
): Promise<unknown> {
  if (
    response.status === 204 ||
    response.status === 205
  ) {
    return undefined;
  }

  const contentType =
    response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  if (contentType.startsWith("text/")) {
    return response.text();
  }

  return response.arrayBuffer();
}

export class AgentRequestError<T = unknown> extends Error {
  readonly status: number;
  readonly headers: Headers;
  readonly data: T;
  readonly error?: string | undefined;

  constructor(response: AgentResponse<T>) {
    const xrpcError = getXrpcErrorData(response.data);

    super(
      xrpcError?.message ??
        `Request failed with status ${response.status}`,
    );

    this.name = "AgentRequestError";
    this.status = response.status;
    this.headers = response.headers;
    this.data = response.data;
    this.error = xrpcError?.error;
  }
}
