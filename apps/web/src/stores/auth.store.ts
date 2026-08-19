import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthSessionResponse } from '@yadec/shared';

interface AuthState {
  user: AuthSessionResponse['user'] | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setSession: (session: AuthSessionResponse) => void;
  setAccessToken: (token: string) => void;
  updateUser: (userUpdates: Partial<AuthSessionResponse['user']>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,

      setSession: (session: AuthSessionResponse) => {
        set({
          user: session.user,
          accessToken: session.tokens.accessToken,
          refreshToken: session.tokens.refreshToken,
          isAuthenticated: true,
        });
      },

      setAccessToken: (token: string) => {
        set({ accessToken: token });
      },

      updateUser: (userUpdates) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userUpdates } : null,
        }));
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: 'yadec_auth_session',
    }
  )
);
