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

const VerifyCodeErrorSchema = z.object({
  statusCode: z.number(),
  message: z.string(),
});

const VerifyCodeResultSchema = z.union([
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
    isError: z.literal(false),
    error: z.null(),
    data: z.null(),
  }),
  z.object({
    isVerified: z.literal(false),
    isError: z.literal(true),
    error: VerifyCodeErrorSchema,
    data: z.null(),
  }),
]);

type TVerifyCodeResult = z.infer<typeof VerifyCodeResultSchema>;

export { VerificationSchema, VerifyCodeResultSchema };
export type { TVerification, TVerifyCodeResult };
