import { createSessionStore } from "./store";

type TSessionState = {
  isAuthenticated: boolean;
};

type TSessionActions = {
  login: () => void;
  logout: () => void;
};

type TSessionStore = TSessionState & TSessionActions;

type TSessionStoreApi = ReturnType<typeof createSessionStore>;

export type { TSessionStore, TSessionState, TSessionActions, TSessionStoreApi };
