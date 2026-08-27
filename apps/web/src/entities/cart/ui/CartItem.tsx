"use client";

import Image from "next/image";
import { type TCartItem } from "@pizza/contracts/domain/cart";
import { getItemDetails } from "../model/getItemDetails";
import { IWithQuantityProps, IWithProductIdProps } from "../model/types";

interface ICartItemProps {
  item: TCartItem;
  ChangeItemQuantitySlot: React.ComponentType<
    IWithProductIdProps & IWithQuantityProps
  >;
  RemoveItemSlot: React.ComponentType<IWithProductIdProps>;
}

function CartItem({
  item,
  ChangeItemQuantitySlot,
  RemoveItemSlot,
}: ICartItemProps) {
  const imageSrc = item.variant.image ?? item.product.baseImage;

  return (
    <div className="group relative flex gap-5 bg-surface px-5 py-4">
      <Image
        src={imageSrc}
        alt={item.product.title}
        width={65}
        height={65}
        className="size-[65px] shrink-0 rounded-full object-cover"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-0.5">
          <p className="text-body font-bold text-foreground">
            {item.product.title}
          </p>
          <p className="text-description leading-description text-foreground-muted">
            {getItemDetails(item)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <ChangeItemQuantitySlot
            quantity={item.quantity}
            productId={item.id}
          />
          <p className="text-body font-bold text-foreground">
            {item.totalPrice} ₽
          </p>
        </div>
      </div>

      <RemoveItemSlot productId={item.id} />
    </div>
  );
}

export { CartItem };
