"use client";

import { Button } from "@pizza/ui/components";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus } from "lucide-react";
import { addProductToCart } from "../api/request";
import { TAddProductToCartDto } from "@pizza/contracts/types/cart";

interface IAddToCartButtonProps {
  productId: number;
}

const AddToCartButton = ({ productId }: IAddToCartButtonProps) => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (dto: TAddProductToCartDto) => addProductToCart(dto),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  return (
    <Button
      variant="ghost"
      size="xl"
      className="bg-surface-accent-light text-primary hover:bg-surface-accent hover:text-primary"
      disabled={isPending}
      onClick={() =>
        mutate({
          id: productId,
          size: "medium",
          dough: "classic",
          ingredients: ["tomato-sauce", "mozzarella", "basil"],
        })
      }
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin" strokeWidth={3} />
      ) : (
        <Plus className="size-4" strokeWidth={3} />
      )}
      Добавить
    </Button>
  );
};

export { AddToCartButton };
