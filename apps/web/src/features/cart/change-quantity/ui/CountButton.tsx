"use client";

import { Button } from "@pizza/ui/components";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Minus, Plus } from "lucide-react";
import { updateCartItemQuantity } from "../api/request";
import { type TGetCartDto } from "@pizza/contracts/domain/cart";
import { useDebouncedCallback } from "@tanstack/react-pacer";
import { useRef, useState } from "react";
import { cn } from "@pizza/ui/lib/utils";
import { COUNT_BUTTON_SIZE, type TCountButtonSize } from "../model/config";
import { patchCartItemQuantity } from "../model/patchCartItemQuantity";

interface ICountButtonProps {
  productId: number;
  quantity: number;
  size?: TCountButtonSize;
  className?: string;
}

const CountButton = ({
  productId,
  quantity,
  size = "sm",
  className,
}: ICountButtonProps) => {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<number | null>(null);
  const previousCartRef = useRef<TGetCartDto | undefined>(undefined);

  if (draft !== null && draft === quantity) {
    setDraft(null);
  }

  const displayed = draft ?? quantity;
  const sizeConfig = COUNT_BUTTON_SIZE[size];

  const { mutate } = useMutation({
    mutationKey: ["cart", "quantity", productId],
    mutationFn: (quantity: number) =>
      updateCartItemQuantity(productId, { quantity }),
    onMutate: async (_, context) => {
      await context.client.cancelQueries({ queryKey: ["cart"] });
    },
    onError: (_, __, ___, context) => {
      context.client.setQueryData(["cart"], previousCartRef.current);
      previousCartRef.current = undefined;
      setDraft(null);
    },
    onSettled: (_, __, ___, ____, context) => {
      if (
        context.client.isMutating({ mutationKey: ["cart", "quantity"] }) === 1
      ) {
        previousCartRef.current = undefined;
        context.client.invalidateQueries({ queryKey: ["cart"] });
      }
    },
  });

  const debouncedMutate = useDebouncedCallback(mutate, {
    wait: 500,
    onUnmount: (d) => d.flush(),
  });

  const handleChange = (next: number) => {
    const nextQuantity = Math.max(1, next);
    setDraft(nextQuantity);

    if (previousCartRef.current === undefined) {
      previousCartRef.current = queryClient.getQueryData(["cart"]);
    }

    void queryClient.cancelQueries({ queryKey: ["cart"] });
    queryClient.setQueryData(["cart"], (oldCart: TGetCartDto | undefined) => {
      if (!oldCart) {
        return oldCart;
      }

      return patchCartItemQuantity(oldCart, productId, nextQuantity);
    });

    debouncedMutate(nextQuantity);
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between",
        sizeConfig.root,
        className,
      )}
    >
      <Button
        type="button"
        variant="outline"
        size={sizeConfig.button}
        className={cn(
          "border-primary bg-surface hover:bg-surface",
          sizeConfig.buttonClassName,
        )}
        aria-label="Уменьшить количество"
        disabled={displayed <= 1}
        onClick={() => handleChange(displayed - 1)}
      >
        <Minus className="size-4 text-primary" strokeWidth={2.5} />
      </Button>

      <span className="text-body font-bold text-foreground">{displayed}</span>

      <Button
        type="button"
        variant="outline"
        size={sizeConfig.button}
        className={cn(
          "border-primary bg-surface hover:bg-surface",
          sizeConfig.buttonClassName,
        )}
        aria-label="Увеличить количество"
        onClick={() => handleChange(displayed + 1)}
      >
        <Plus className="size-4 text-primary" strokeWidth={2.5} />
      </Button>
    </div>
  );
};

export { CountButton };
