import { createStore } from "zustand/vanilla";
import { TSessionState, TSessionStore } from "./types";

const defaultInitState: TSessionState = {
  isAuthenticated: false,
};

const createSessionStore = (initState: TSessionState = defaultInitState) => {
  return createStore<TSessionStore>((set) => ({
    ...initState,
    login: () => set({ isAuthenticated: true }),
    logout: () => set({ isAuthenticated: false }),
  }));
};

export { createSessionStore };
