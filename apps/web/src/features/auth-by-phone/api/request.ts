import { httpClient, isHttpError } from "@/shared/api";

async function requestCode(phone: string) {
  try {
    const res = await httpClient.post("/auth/verification/request-code", {
      body: { phone },
    });
    return res;
  } catch (error: unknown) {
    if (isHttpError(error)) {
      console.error("Произошла ошибка при запросе кода: " + error);
    }
    // TODO: Обработать uncaught ошибки (error.tsx)
    throw error;
  }
}

async function verifyCode(code: string) {
  try {
    const res = await httpClient.post("/auth/verification/verify-code", {
      body: { code },
    });
    return res;
  } catch (error: unknown) {
    if (isHttpError(error)) {
      console.error("Произошла ошибка при проверке кода: " + error);
    }
    // TODO: Обработать uncaught ошибки (error.tsx)
    throw error;
  }
}

export { requestCode, verifyCode };
