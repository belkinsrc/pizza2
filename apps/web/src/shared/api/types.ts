type THttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type TQueryParamValue = string | number | boolean | null | undefined;

type TQueryParams = Record<string, TQueryParamValue | TQueryParamValue[]>;

interface TRequestOptions extends Omit<RequestInit, "method" | "body"> {
  params?: TQueryParams;
  body?: unknown;
  timeout?: number;
}

interface THttpClientConfig {
  baseUrl: string;
  headers?: HeadersInit;
  timeout?: number;
}

type TRequestMethod = <TResponse>(
  path: string,
  options?: TRequestOptions,
) => Promise<TResponse>;

interface THttpClient {
  request: <TResponse>(
    method: THttpMethod,
    path: string,
    options?: TRequestOptions,
  ) => Promise<TResponse>;
  get: TRequestMethod;
  post: TRequestMethod;
  put: TRequestMethod;
  patch: TRequestMethod;
  delete: TRequestMethod;
}

export type {
  THttpMethod,
  TQueryParams,
  TQueryParamValue,
  TRequestOptions,
  THttpClientConfig,
  THttpClient,
};
