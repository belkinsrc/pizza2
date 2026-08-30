const COOKIES = {
  sessionToken: "session_token",
  guestToken: "guest_token",
  verificationToken: "verification_token",
} as const;

type TCookies = (typeof COOKIES)[keyof typeof COOKIES];

export { COOKIES };
export type { TCookies };
