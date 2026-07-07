class HttpError extends Error {
  readonly status: number;
  readonly statusText: string;
  readonly url: string;
  readonly data: unknown;

  constructor(params: {
    status: number;
    statusText: string;
    url: string;
    data: unknown;
  }) {
    super(`HTTP ${params.status} ${params.statusText} (${params.url})`);
    this.name = "HttpError";
    this.status = params.status;
    this.statusText = params.statusText;
    this.url = params.url;
    this.data = params.data;
  }
}

const isHttpError = (error: unknown): error is HttpError =>
  error instanceof HttpError;

export { HttpError, isHttpError };
