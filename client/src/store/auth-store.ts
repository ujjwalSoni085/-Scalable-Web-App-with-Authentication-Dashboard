import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser } from '../features/auth/types';

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  hydrated: boolean;
  setAuth: (payload: { user: AuthUser; token: string }) => void;
  logout: () => void;
  setHydrated: (value: boolean) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      hydrated: false,
      setAuth: ({ user, token }) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
      setHydrated: (value: boolean) => set({ hydrated: value }),
    }),
    {
      name: 'dashboard-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);

