"use client";

import { Button } from "@pizza/ui/components";
import { useMutation } from "@tanstack/react-query";
import { Minus, Plus } from "lucide-react";
import { updateCartItemQuantity } from "../api/request";
import { TGetCartResponse } from "@pizza/contracts/types/cart";
import { useDebouncedCallback } from "@tanstack/react-pacer";
import { useEffect, useState } from "react";
import { cn } from "@pizza/ui/lib/utils";
import { COUNT_BUTTON_SIZE, type TCountButtonSize } from "../model/config";

interface ICountButtonProps {
  productId: number;
  amount: number;
  size?: TCountButtonSize;
  className?: string;
}

const CountButton = ({
  productId,
  amount,
  size = "sm",
  className,
}: ICountButtonProps) => {
  const [draft, setDraft] = useState<number | null>(null);
  const displayed = draft ?? amount;
  const sizeConfig = COUNT_BUTTON_SIZE[size];

  const { mutate } = useMutation({
    mutationKey: ["cart", "quantity", productId],
    mutationFn: (quantity: number) =>
      updateCartItemQuantity(productId, { quantity }),
    onMutate: async (variables: number, context) => {
      await context.client.cancelQueries({ queryKey: ["cart"] });

      const previousState = context.client.getQueryData(["cart"]);

      context.client.setQueryData(["cart"], (oldCart: TGetCartResponse) => {
        const products = oldCart.products.map((product) => {
          if (product.id === productId) {
            return { ...product, amount: variables };
          }
          return product;
        });
        return { products };
      });

      return { previousState };
    },
    onError: (_, __, onMutateResult, context) => {
      context.client.setQueryData(["cart"], onMutateResult?.previousState);
      setDraft(null);
    },
    onSettled: (_, __, ___, ____, context) => {
      if (
        context.client.isMutating({ mutationKey: ["cart", "quantity"] }) === 1
      ) {
        context.client.invalidateQueries({ queryKey: ["cart"] });
      }
    },
  });

  const debouncedMutate = useDebouncedCallback(mutate, {
    wait: 500,
    onUnmount: (d) => d.flush(),
  });

  useEffect(() => {
    if (draft !== null && draft === amount) {
      setDraft(null);
    }
  }, [amount, draft]);

  const handleChange = (next: number) => {
    const quantity = Math.max(1, next);
    setDraft(quantity);
    debouncedMutate(quantity);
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
