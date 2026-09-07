"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldError,
  FieldGroup,
} from "@pizza/ui/components";
import { PHONE_DIALOG_CLOSE_DELAY_MS } from "@pizza/contracts/cookies";
import { useMutation } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { IMaskInput } from "react-imask";
import { requestCode } from "../api/request";
import { PHONE_MASK, PHONE_PLACEHOLDER } from "../model/consts";
import {
  AuthByPhoneSchema,
  type TAuthByPhoneFormValues,
} from "../model/schema";
import { useRef, useState } from "react";
import { VerifyCode } from "./VerifyCode";

const RequestCode = () => {
  const form = useForm<TAuthByPhoneFormValues>({
    resolver: zodResolver(AuthByPhoneSchema),
    defaultValues: {
      phoneNumber: "",
    },
  });

  const [open, setOpen] = useState(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [verifyPhoneNumber, setVerifyPhoneNumber] = useState("");
  const skipCloseFocusRef = useRef(false);

  const { mutate } = useMutation({
    mutationFn: (phoneNumber: string) => requestCode(phoneNumber),
    onSuccess: (_data, phoneNumber) => {
      setVerifyPhoneNumber(phoneNumber);
      skipCloseFocusRef.current = true;
      setOpen(false);
      window.setTimeout(() => {
        setIsVerifyOpen(true);
      }, PHONE_DIALOG_CLOSE_DELAY_MS);
    },
    onSettled: () => {
      form.reset();
    },
  });

  function onSubmit(data: TAuthByPhoneFormValues) {
    mutate(data.phoneNumber);
  }

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="xl"
            className="border-primary bg-surface text-primary hover:bg-surface hover:text-primary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/header/user-icon.svg"
              alt=""
              width={12}
              height={14}
              className="h-[14px] w-auto"
            />
            Войти
          </Button>
        </DialogTrigger>

        <DialogContent
          className="w-[450px] max-w-[calc(100%-2rem)] gap-0 rounded-[18px] border-0 bg-surface p-[40px_45px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.04)] sm:max-w-[450px]"
          showCloseButton
          onCloseAutoFocus={(event) => {
            if (skipCloseFocusRef.current) {
              event.preventDefault();
              skipCloseFocusRef.current = false;
            }
          }}
        >
          <DialogHeader className="mb-8 gap-0 pr-[72px]">
            <DialogTitle className="text-[30px] leading-normal font-semibold text-foreground">
              Вход в аккаунт
            </DialogTitle>
            <DialogDescription className="mt-1 max-w-[260px] text-body leading-normal text-foreground-secondary">
              Введите номер телефона, чтобы войти или зарегистрироваться
            </DialogDescription>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/auth/phone-illustration.png"
              alt=""
              width={60}
              height={60}
              className="pointer-events-none absolute top-[51px] right-[45px] size-[60px] object-contain"
            />
          </DialogHeader>

          <form
            id="request-code-form"
            noValidate
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FieldGroup className="gap-5">
              <Controller
                name="phoneNumber"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <IMaskInput
                      mask={PHONE_MASK}
                      id="request-code"
                      name={field.name}
                      value={field.value}
                      inputRef={field.ref}
                      onBlur={field.onBlur}
                      onAccept={(value) => field.onChange(value)}
                      aria-invalid={fieldState.invalid}
                      placeholder={PHONE_PLACEHOLDER}
                      autoComplete="tel"
                      className="h-12 w-full rounded-[10px] border border-[#efefef] bg-surface px-[18px] text-body text-foreground outline-none placeholder:text-foreground transition-colors focus-visible:border-primary aria-invalid:border-destructive"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Button
                type="submit"
                form="request-code-form"
                className="h-[55px] w-full rounded-[18px] text-body font-bold"
              >
                Получить код в SMS
              </Button>
            </FieldGroup>
          </form>
        </DialogContent>
      </Dialog>
      <VerifyCode
        open={isVerifyOpen}
        onOpenChange={setIsVerifyOpen}
        phoneNumber={verifyPhoneNumber}
      />
    </>
  );
};

export { RequestCode };
