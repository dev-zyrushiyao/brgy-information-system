import { create } from "zustand";
import AuthSession from "../client-utils/types/auth-session";

type State = {
  authSession: AuthSession | null;
};

type Action = {
  updateAuthSession: (authSession: State["authSession"]) => void;
};

const useAuthStore = create<State & Action>()((set) => ({
  authSession: null,
  updateAuthSession: (authSession) => set(() => ({ authSession: authSession })),
}));

export default useAuthStore;
