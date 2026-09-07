const COOKIES = {
  sessionToken: "session_token",
  guestToken: "guest_token",
  verificationToken: "verification_token",
} as const;

const RESEND_COOLDOWN_SECONDS = 30;
const PHONE_DIALOG_CLOSE_DELAY_MS = 120;

type TCookies = (typeof COOKIES)[keyof typeof COOKIES];

export { COOKIES, RESEND_COOLDOWN_SECONDS, PHONE_DIALOG_CLOSE_DELAY_MS };
export type { TCookies };
