"use client";

import { XIcon } from "lucide-react";
import { Button } from "@pizza/ui/components";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeItemFromCart } from "@/entities/cart/api/request";

interface IRemoveCartItemButtonProps {
  productId: number;
}

const RemoveCartItemButton = ({ productId }: IRemoveCartItemButtonProps) => {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: (id: number) => removeItemFromCart(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className="absolute top-3 right-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      onClick={() => mutate(productId)}
    >
      <XIcon />
      <span className="sr-only">Удалить</span>
    </Button>
  );
};

export { RemoveCartItemButton };
