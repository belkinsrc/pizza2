import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@pizza/ui/components";
import { IWithQuantityProps, IWithProductIdProps } from "../model/types";
import { CartBoundary } from "./CartBoundary";

interface ICartProps {
  ChangeItemQuantitySlot: React.ComponentType<
    IWithProductIdProps & IWithQuantityProps
  >;
  RemoveItemSlot: React.ComponentType<IWithProductIdProps>;
}

const Cart = async ({ ChangeItemQuantitySlot, RemoveItemSlot }: ICartProps) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon-xl"
          aria-label="Корзина"
          className="border-primary bg-surface hover:bg-surface"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/header/cart-icon.svg"
            alt=""
            width={16}
            height={16}
            className="size-4"
          />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full max-w-[395px] flex-col gap-0 p-0">
        <SheetHeader className="sr-only">
          <SheetTitle>Корзина</SheetTitle>
        </SheetHeader>
        <CartBoundary
          ChangeItemQuantitySlot={ChangeItemQuantitySlot}
          RemoveItemSlot={RemoveItemSlot}
        />
      </SheetContent>
    </Sheet>
  );
};

export { Cart };
