"use client";

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Button, SheetClose } from "@pizza/ui/components";

const EMPTY_CART_IMAGE = "/images/empty-cart.png";

const CartContentEmpty = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <Image
        src={EMPTY_CART_IMAGE}
        alt="Корзина пустая"
        width={120}
        height={120}
      />

      <div className="flex flex-col gap-3">
        <p className="text-section-title font-semibold text-foreground">
          Корзина пустая
        </p>
        <p className="mx-auto max-w-[285px] text-body text-foreground/40">
          Добавьте хотя бы одну пиццу, чтобы совершить заказ
        </p>
      </div>

      <SheetClose asChild>
        <Button className="h-[55px] w-[230px] gap-2 rounded-[18px] text-button font-bold">
          <ArrowLeft className="size-5" />
          Вернуться назад
        </Button>
      </SheetClose>
    </div>
  );
};

export { CartContentEmpty };
