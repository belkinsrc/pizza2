import { httpClient, isHttpError, TRequestOptions } from "@/shared/api";

async function getMe(options?: TRequestOptions) {
  try {
    await httpClient.get<void>("/auth/me", options);
    return true;
  } catch (error: unknown) {
    if (isHttpError(error) && (error.status === 401 || error.status === 400)) {
      return false;
    }
    // TODO: Обработать uncaught ошибки (error.tsx)
    throw error;
  }
}

async function logout() {
  await httpClient.post<void>("/auth/logout");
}

export { getMe, logout };
