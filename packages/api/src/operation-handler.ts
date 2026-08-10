export interface OperationResponse {
  readonly data: unknown;
  readonly headers: Headers;
  readonly status: number;
}

export interface OperationHandler {
  (
    params: unknown,
    input: unknown,
    request: unknown,
  ): Promise<OperationResponse>;
}

export type OperationMap = Readonly<
  Record<string, OperationHandler>
>;