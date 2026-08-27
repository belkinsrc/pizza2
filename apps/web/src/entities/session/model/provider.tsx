"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import { useStore } from "zustand";
import { TSessionStore, TSessionStoreApi } from "./types";
import { createSessionStore } from "./store";

const SessionStoreContext = createContext<TSessionStoreApi | undefined>(
  undefined,
);

interface ISessionStoreProviderProps {
  children: ReactNode;
}

const SessionStoreProvider = ({ children }: ISessionStoreProviderProps) => {
  const [store] = useState(() => createSessionStore());

  return <SessionStoreContext value={store}>{children}</SessionStoreContext>;
};

const useSessionStore = <T,>(selector: (store: TSessionStore) => T): T => {
  const sessionStoreContext = useContext(SessionStoreContext);

  if (!sessionStoreContext) {
    throw new Error(`useSessionStore must be used within SessionStoreProvider`);
  }

  return useStore(sessionStoreContext, selector);
};

export { SessionStoreProvider, useSessionStore };
