import { Button } from "@pizza/ui/components";
import { getResendButtonLabel } from "../model/getResendButtonLabel";
import { useResendTimer } from "../model/useResendTimer";
import { useMutation } from "@tanstack/react-query";
import { requestCode } from "../api/request";
import { cn } from "@pizza/ui/lib/utils";
import { RESEND_COOLDOWN_SECONDS } from "@pizza/contracts/cookies";
import type { RefObject } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { TVerifyCodeFormValues } from "../model/schema";

interface IResendButtonProps {
  phoneNumber: string;
  form: UseFormReturn<TVerifyCodeFormValues>;
  open: boolean;
  isPending: boolean;
  submittedCodeRef: RefObject<string | null>;
}

const ResendButton = ({
  phoneNumber,
  form,
  open,
  isPending,
  submittedCodeRef,
}: IResendButtonProps) => {
  const { remaining, isCoolingDown, restart } = useResendTimer(
    RESEND_COOLDOWN_SECONDS,
    open,
  );

  const { mutate: resend, isPending: isResendPending } = useMutation({
    mutationFn: () => requestCode(phoneNumber),
    onSuccess: () => {
      submittedCodeRef.current = null;
      form.reset();
      restart();
    },
  });

  return (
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
  );
};

export { ResendButton };
