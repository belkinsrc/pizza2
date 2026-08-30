import z from 'zod';

const VerificationSchema = z.object({
  verificationCode: z.string(),
  phoneNumber: z.string(),
  attemptCount: z.number(),
  resendCount: z.number(),
  resendCooldownSeconds: z.number(),
  isVerified: z.boolean(),
});

type TVerification = z.infer<typeof VerificationSchema>;

export { VerificationSchema };
export type { TVerification };
