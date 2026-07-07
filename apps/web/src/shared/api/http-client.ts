import { createHttpClient } from "./create-http-client";

const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5001";

const httpClient = createHttpClient({
  baseUrl,
  timeout: 15_000,
});

export { httpClient };
