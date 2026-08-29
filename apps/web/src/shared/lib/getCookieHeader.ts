import { COOKIES } from "@pizza/contracts/cookies";
import { cookies } from "next/headers";

async function getCookieHeader(): Promise<{ Cookie: string }> {
  const cookieStore = await cookies();

  const pairs: string[] = [];

  const guestToken = cookieStore.get(COOKIES.guestToken)?.value;
  if (guestToken) {
    pairs.push(`${COOKIES.guestToken}=${guestToken}`);
  }

  const sessionToken = cookieStore.get(COOKIES.sessionToken)?.value;
  if (sessionToken) {
    pairs.push(`${COOKIES.sessionToken}=${sessionToken}`);
  }

  return { Cookie: pairs.join("; ") };
}

export { getCookieHeader };
