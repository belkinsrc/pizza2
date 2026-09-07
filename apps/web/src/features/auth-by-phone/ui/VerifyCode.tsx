"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Field,
  FieldError,
  FieldGroup,
} from "@pizza/ui/components";
import { cn } from "@pizza/ui/lib/utils";
import { RESEND_COOLDOWN_SECONDS } from "@pizza/contracts/cookies";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { requestCode, verifyCode } from "../api/request";
import { CODE_LENGTH } from "../model/consts";
import { getResendButtonLabel } from "../model/getResendButtonLabel";
import {
  VerifyCodeSchema,
  type TVerifyCodeFormValues,
} from "../model/schema";
import { useResendTimer } from "../model/useResendTimer";
import { CodeInput } from "./CodeInput";

interface IVerifyCodeProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  phoneNumber: string;
}

const VerifyCode = ({ open, onOpenChange, phoneNumber }: IVerifyCodeProps) => {
  const form = useForm<TVerifyCodeFormValues>({
    resolver: zodResolver(VerifyCodeSchema),
    defaultValues: {
      code: "",
    },
  });

  const queryClient = useQueryClient();
  const submittedCodeRef = useRef<string | null>(null);
  const { remaining, isCoolingDown, restart } = useResendTimer(
    RESEND_COOLDOWN_SECONDS,
    open,
  );

  const { mutate, isPending } = useMutation({
    mutationFn: (code: string) => verifyCode(code),
    onSuccess: () => {
      queryClient.invalidateQueries();
      submittedCodeRef.current = null;
      form.reset();
      onOpenChange(false);
    },
    onError: () => {
      submittedCodeRef.current = null;
      form.setError("code", { message: "Неверный код подтверждения" });
    },
  });

  const { mutate: resend, isPending: isResendPending } = useMutation({
    mutationFn: () => requestCode(phoneNumber),
    onSuccess: () => {
      submittedCodeRef.current = null;
      form.reset();
      restart();
    },
  });

  function onSubmit(data: TVerifyCodeFormValues) {
    if (isPending) {
      return;
    }
    mutate(data.code);
  }

  function handleCodeChange(code: string, onChange: (value: string) => void) {
    onChange(code);
    form.clearErrors("code");

    if (
      code.length === CODE_LENGTH &&
      submittedCodeRef.current !== code &&
      !isPending
    ) {
      submittedCodeRef.current = code;
      mutate(code);
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      submittedCodeRef.current = null;
      form.reset();
    }
    onOpenChange(nextOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="w-[450px] max-w-[calc(100%-2rem)] gap-0 rounded-[18px] border-0 bg-surface p-[40px_45px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.04)] sm:max-w-[450px]"
        showCloseButton
      >
        <DialogHeader className="mb-8 gap-0 pr-[72px]">
          <DialogTitle className="text-[30px] leading-normal font-semibold text-foreground">
            Введите код
          </DialogTitle>
          <DialogDescription className="mt-1 max-w-[270px] text-body leading-normal text-foreground-secondary">
            SMS-код был отправлен на номер телефона {phoneNumber}
          </DialogDescription>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/auth/code-illustration.svg"
            alt=""
            width={60}
            height={60}
            className="pointer-events-none absolute top-[51px] right-[45px] size-[60px] object-contain"
          />
        </DialogHeader>

        <form
          id="verify-code-form"
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup className="gap-5">
            <Controller
              name="code"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  className="items-center"
                  data-invalid={fieldState.invalid}
                >
                  <CodeInput
                    id="verify-code"
                    value={field.value}
                    length={CODE_LENGTH}
                    disabled={isPending}
                    invalid={fieldState.invalid}
                    autoFocus
                    onChange={(code) => handleCodeChange(code, field.onChange)}
                  />
                  {fieldState.invalid && (
                    <FieldError
                      className="text-center"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Button type="submit" className="sr-only">
              Подтвердить код
            </Button>

            <Button
              type="button"
              className={cn(
                "h-[55px] w-full rounded-[18px] text-body font-bold",
                isCoolingDown &&
                  "disabled:bg-[#f4f4f4] disabled:text-foreground-muted disabled:opacity-100",
              )}
              disabled={isCoolingDown || isResendPending || isPending}
              onClick={() => resend()}
            >
              {getResendButtonLabel(remaining)}
            </Button>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export { VerifyCode };
