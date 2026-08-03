import { ShoppingCart } from "lucide-react";
import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@pizza/ui/components";
import { IWithAmountProps, IWithProductIdProps } from "../model/types";
import { CartBoundary } from "./CartBoundary";

interface ICartProps {
  ChangeItemQuantitySlot: React.ComponentType<
    IWithProductIdProps & IWithAmountProps
  >;
  RemoveItemSlot: React.ComponentType<IWithProductIdProps>;
}

const Cart = async ({ ChangeItemQuantitySlot, RemoveItemSlot }: ICartProps) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="gap-2">
          <ShoppingCart />
          Корзина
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
