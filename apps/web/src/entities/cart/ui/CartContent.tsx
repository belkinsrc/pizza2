"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@pizza/ui/components";
import { CartItem } from "./CartItem";
import { TGetCartResponse } from "@pizza/contracts/types/cart";
import { IWithAmountProps, IWithProductIdProps } from "../model/types";

interface ICartContentProps {
  cart: TGetCartResponse;
  ChangeItemQuantitySlot: React.ComponentType<
    IWithProductIdProps & IWithAmountProps
  >;
  RemoveItemSlot: React.ComponentType<IWithProductIdProps>;
}

const CartContent = ({
  cart,
  ChangeItemQuantitySlot,
  RemoveItemSlot,
}: ICartContentProps) => {
  return (
    <div className="flex h-full flex-1 flex-col bg-[#F4F1EE]">
      <div className="bg-surface px-6 py-5">
        <p className="text-section-title font-bold text-foreground">
          В корзине {cart.products.length} товара
        </p>
      </div>

      <ul className="flex flex-1 flex-col gap-2 overflow-y-auto py-3">
        {cart.products.map((product) => (
          <li key={product.id}>
            <CartItem
              product={product}
              ChangeItemQuantitySlot={ChangeItemQuantitySlot}
              RemoveItemSlot={RemoveItemSlot}
            />
          </li>
        ))}
      </ul>

      <div className="mt-auto bg-surface p-8 pb-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-end text-body">
            <span className="text-foreground-secondary">Итого:</span>
            <span className="relative -top-1 mx-2 flex-1 border-b border-dashed border-[#DFDFDF]" />
            <span className="font-extrabold text-foreground">
              {cart.totalPrice} ₽
            </span>
          </div>

          {/* <div className="flex items-end text-body">
            <span className="text-foreground-secondary">Налог 5%:</span>
            <span className="relative -top-1 mx-2 flex-1 border-b border-dashed border-[#DFDFDF]" />
            <span className="font-extrabold text-foreground">112 ₽</span>
          </div> */}
        </div>

        <Button className="mt-5 h-[55px] w-full gap-2 rounded-[18px] text-button font-bold text-white">
          Оформить заказ
          <ArrowRight className="size-5" />
        </Button>
      </div>
    </div>
  );
};

export { CartContent };
