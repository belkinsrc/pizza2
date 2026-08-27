"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
// import { SessionStoreProvider } from "@/entities/session";
import { getQueryClient } from "./queryClient";

const Providers = ({ children }: { children: React.ReactNode }) => {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools />
      {/* <SessionStoreProvider>{children}</SessionStoreProvider> */}
      {children}
    </QueryClientProvider>
  );
};

export { Providers };
