"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { IWithQuantityProps, IWithProductIdProps } from "../model/types";
import { CartContent } from "./CartContent";
import { getCart } from "../api/request";
import { CartContentEmpty } from "./CartContentEmpty";

interface ICartBoundaryProps {
  ChangeItemQuantitySlot: React.ComponentType<
    IWithProductIdProps & IWithQuantityProps
  >;
  RemoveItemSlot: React.ComponentType<IWithProductIdProps>;
}

const CartBoundary = ({
  ChangeItemQuantitySlot,
  RemoveItemSlot,
}: ICartBoundaryProps) => {
  const { data: cart } = useSuspenseQuery({
    queryKey: ["cart"],
    queryFn: getCart,
  });

  return (
    <>
      {cart.items.length > 0 ? (
        <CartContent
          cart={cart}
          ChangeItemQuantitySlot={ChangeItemQuantitySlot}
          RemoveItemSlot={RemoveItemSlot}
        />
      ) : (
        <CartContentEmpty />
      )}
    </>
  );
};

export { CartBoundary };
