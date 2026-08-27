"use client";

import { Button } from "@pizza/ui/components";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus } from "lucide-react";
import { addProductToCart } from "../api/request";
import { type TAddProductToCartDto } from "@pizza/contracts/domain/cart";
import { type TProductWithVariants } from "@pizza/contracts/domain/product";
import { useProductSelection } from "@/entities/product";

interface IAddToCartButtonProps {
  product: TProductWithVariants;
}

const AddToCartButton = ({ product }: IAddToCartButtonProps) => {
  const queryClient = useQueryClient();
  const { productVariantId, additionalIngredientIds } =
    useProductSelection(product);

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
      onClick={() => mutate({ productVariantId, additionalIngredientIds })}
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
