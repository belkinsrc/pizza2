import { z } from "zod";
import { CODE_LENGTH, PHONE_PATTERN } from "./consts";

const AuthByPhoneSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "Введите номер телефона")
    .regex(PHONE_PATTERN, "Введите номер полностью"),
});

const VerifyCodeSchema = z.object({
  code: z
    .string()
    .min(1, "Введите код")
    .regex(new RegExp(`^\\d{${CODE_LENGTH}}$`), "Введите код полностью"),
});

type TAuthByPhoneFormValues = z.infer<typeof AuthByPhoneSchema>;
type TVerifyCodeFormValues = z.infer<typeof VerifyCodeSchema>;

export {
  AuthByPhoneSchema,
  VerifyCodeSchema,
  type TAuthByPhoneFormValues,
  type TVerifyCodeFormValues,
};
