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

const VerifyCodeResultSchema = z.discriminatedUnion('isVerified', [
  z.object({
    isVerified: z.literal(true),
    isError: z.literal(false),
    error: z.null(),
    data: z.object({
      phoneNumber: z.string(),
    }),
  }),
  z.object({
    isVerified: z.literal(false),
    isError: z.boolean(),
    error: z.string().nullable(),
    data: z.null(),
  }),
]);

type TVerifyCodeResult = z.infer<typeof VerifyCodeResultSchema>;

export { VerificationSchema, VerifyCodeResultSchema };
export type { TVerification, TVerifyCodeResult };
