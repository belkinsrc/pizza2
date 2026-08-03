import { HttpError } from "./http-error";
import type {
  THttpClient,
  THttpClientConfig,
  THttpMethod,
  TQueryParams,
  TRequestOptions,
} from "./types";

const buildUrl = (
  baseUrl: string,
  path: string,
  params?: TQueryParams,
): string => {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${normalizedBase}${normalizedPath}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === null || value === undefined) continue;

      if (Array.isArray(value)) {
        for (const item of value) {
          if (item === null || item === undefined) continue;
          url.searchParams.append(key, String(item));
        }
        continue;
      }

      url.searchParams.append(key, String(value));
    }
  }

  return url.toString();
};

const isJsonResponse = (response: Response): boolean =>
  response.headers.get("content-type")?.includes("application/json") ?? false;

const parseResponseBody = async (response: Response): Promise<unknown> => {
  if (response.status === 204 || response.status === 205) return null;
  if (isJsonResponse(response)) return response.json();
  return response.text();
};

const mergeSignals = (
  external: AbortSignal | null | undefined,
  timeout: number | undefined,
): { signal: AbortSignal | undefined; clear: () => void } => {
  if (!timeout) {
    return { signal: external ?? undefined, clear: () => {} };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  const clear = () => clearTimeout(timer);

  if (external) {
    if (external.aborted) {
      controller.abort();
    } else {
      external.addEventListener("abort", () => controller.abort(), {
        once: true,
      });
    }
  }

  return { signal: controller.signal, clear };
};

const createHttpClient = (config: THttpClientConfig): THttpClient => {
  const request = async <TResponse>(
    method: THttpMethod,
    path: string,
    options: TRequestOptions = {},
  ): Promise<TResponse> => {
    const { params, body, timeout, headers, signal, ...rest } = options;

    const url = buildUrl(config.baseUrl, path, params);
    const isFormData = body instanceof FormData;
    const hasBody = body !== undefined && method !== "GET";

    const requestHeaders = new Headers(config.headers);
    if (hasBody && !isFormData) {
      requestHeaders.set("content-type", "application/json");
    }
    new Headers(headers).forEach((value, key) =>
      requestHeaders.set(key, value),
    );

    const { signal: requestSignal, clear } = mergeSignals(
      signal,
      timeout ?? config.timeout,
    );

    let response: Response;
    try {
      response = await fetch(url, {
        ...rest,
        method,
        headers: requestHeaders,
        signal: requestSignal,
        body: hasBody
          ? isFormData
            ? (body as FormData)
            : JSON.stringify(body)
          : undefined,
        credentials: "include",
      });
    } finally {
      clear();
    }

    const data = await parseResponseBody(response);

    if (!response.ok) {
      throw new HttpError({
        status: response.status,
        statusText: response.statusText,
        url,
        data,
      });
    }

    return data as TResponse;
  };

  return {
    request,
    get: (path, options) => request("GET", path, options),
    post: (path, options) => request("POST", path, options),
    put: (path, options) => request("PUT", path, options),
    patch: (path, options) => request("PATCH", path, options),
    delete: (path, options) => request("DELETE", path, options),
  };
};

export { createHttpClient };
