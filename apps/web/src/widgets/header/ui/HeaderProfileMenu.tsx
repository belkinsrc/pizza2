"use client";

import { logout } from "@/entities/session";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@pizza/ui/components";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const menuItemClassName =
  "h-[38px] cursor-pointer rounded-none px-4 text-description font-semibold text-foreground focus:bg-[#fffaf6] focus:text-[#fe5f1e] data-highlighted:bg-[#fffaf6] data-highlighted:text-[#fe5f1e]";

const HeaderProfileMenu = () => {
  const queryClient = useQueryClient();

  const { mutate: logoutMutate } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(["session"], false);
    },
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="xl"
          className="border-primary bg-surface text-primary hover:bg-surface hover:text-primary aria-expanded:bg-surface aria-expanded:text-primary"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/header/user-icon.svg"
            alt=""
            width={12}
            height={14}
            className="h-[14px] w-auto"
          />
          Профиль
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={7}
        className="w-[132px] min-w-[132px] rounded-[10px] border border-[#f8f8f8] bg-surface p-[13px_1px_9px] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.05)] ring-0"
      >
        <DropdownMenuItem className={menuItemClassName}>
          Настройки
        </DropdownMenuItem>
        <DropdownMenuItem className={menuItemClassName}>
          Заказы
        </DropdownMenuItem>
        <DropdownMenuSeparator className="mx-px my-0 bg-border-light" />
        <DropdownMenuItem
          className={menuItemClassName}
          onSelect={() => logoutMutate()}
        >
          Выйти
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export { HeaderProfileMenu };
