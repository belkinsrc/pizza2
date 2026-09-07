import { z } from "zod";
import { PHONE_PATTERN } from "./consts";

const AuthByPhoneSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "Введите номер телефона")
    .regex(PHONE_PATTERN, "Введите номер полностью"),
});

type TAuthByPhoneFormValues = z.infer<typeof AuthByPhoneSchema>;

export { AuthByPhoneSchema, type TAuthByPhoneFormValues };
