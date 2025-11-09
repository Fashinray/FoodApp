import { create } from "zustand";
import { supabase } from "../services/supabaseClients";


type User = {
  id: string;
  email: string;
} | null;

type AuthState = {
  user: User;
  loading: boolean;
  setUser: (user: User) => void;
  signOut: () => Promise<void>;
  checkSession: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  setUser: (user) => set({ user }),

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  },

  checkSession: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (!error && data.user) {
      set({
        user: {
          id: data.user.id,
          email: data.user.email ?? "",
        },
      });
    } else {
      set({ user: null });
    }
    set({ loading: false });
  },
}));
