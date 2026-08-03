"use client";

import Image from "next/image";
import { TCartItem } from "@pizza/contracts/types/cart";
import { IWithAmountProps, IWithProductIdProps } from "../model/types";

interface ICartItemProps {
  product: TCartItem;
  ChangeItemQuantitySlot: React.ComponentType<
    IWithProductIdProps & IWithAmountProps
  >;
  RemoveItemSlot: React.ComponentType<IWithProductIdProps>;
}

function CartItem({
  product,
  ChangeItemQuantitySlot,
  RemoveItemSlot,
}: ICartItemProps) {
  return (
    <div className="group relative flex gap-5 bg-surface px-5 py-4">
      <Image
        src={product.image}
        alt="Чизбургер-пицца"
        width={65}
        height={65}
        className="size-[65px] shrink-0 rounded-full object-cover"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-0.5">
          <p className="text-body font-bold text-foreground">{product.title}</p>
          <p className="text-description leading-description text-foreground-muted">
            {product.ingredients.join(", ")}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <ChangeItemQuantitySlot
            amount={product.amount}
            productId={product.id}
          />
          <p className="text-body font-bold text-foreground">
            {product.totalPrice} ₽
          </p>
        </div>
      </div>

      <RemoveItemSlot productId={product.id} />
    </div>
  );
}

export { CartItem };
