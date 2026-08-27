import { z } from "zod";

const PHONE_MASK = "+{7} (000) 000-00-00";
const PHONE_PLACEHOLDER = "+7 (921) XXX-XX-XX";
const PHONE_PATTERN = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

const authByPhoneSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "Введите номер телефона")
    .regex(PHONE_PATTERN, "Введите номер полностью"),
});

type TAuthByPhoneFormValues = z.infer<typeof authByPhoneSchema>;

export {
  PHONE_MASK,
  PHONE_PLACEHOLDER,
  authByPhoneSchema,
  type TAuthByPhoneFormValues,
};
