"use client";

import { getMe } from "@/entities/session";
import { AuthByPhone } from "@/features/auth-by-phone";
import { useQuery } from "@tanstack/react-query";
import { HeaderProfileMenu } from "./HeaderProfileMenu";

const HeaderAuth = () => {
  const { data: isAuthenticated } = useQuery({
    queryKey: ["session"],
    queryFn: () => getMe(),
  });

  if (isAuthenticated) {
    return <HeaderProfileMenu />;
  }

  return <AuthByPhone />;
};

export { HeaderAuth };
