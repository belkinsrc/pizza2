import Image from "next/image";
import Link from "next/link";
import { Cart } from "@/entities/cart";
import { CountButton } from "@/features/cart/change-quantity";
import { RemoveCartItemButton } from "@/features/cart/remove-item";
import { HeaderAuth } from "./HeaderAuth";

const Header = () => {
  return (
    <header className="-mx-container-inner-x pb-6 flex items-center justify-between gap-4 border-b border-[#EDEDED] px-container-inner-x">
      <Link href="/" className="flex shrink-0 items-center gap-[15px]">
        <span className="relative size-[35px] shrink-0 overflow-hidden">
          <Image
            src="/images/header/pizza-logo.png"
            alt=""
            width={35}
            height={35}
            className="size-full object-contain"
            priority
          />
        </span>
        <span className="flex flex-col">
          <span className="text-logo font-black tracking-logo text-foreground uppercase">
            NEXT PIZZA
          </span>
          <span className="text-body font-normal text-foreground-secondary">
            вкусней уже некуда
          </span>
        </span>
      </Link>

      <div className="min-w-0 flex-1" aria-hidden />

      <div className="flex shrink-0 items-center gap-[15px]">
        <HeaderAuth />

        <Cart
          ChangeItemQuantitySlot={CountButton}
          RemoveItemSlot={RemoveCartItemButton}
        />
      </div>
    </header>
  );
};

export { Header };
