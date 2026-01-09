import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  currentApp: 'doctor' | 'patient';
  login: (user: User) => void;
  logout: () => void;
  setCurrentApp: (app: 'doctor' | 'patient') => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      currentApp: 'doctor',

      login: (user: User) =>
        set({
          user,
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
        }),

      setCurrentApp: (app: 'doctor' | 'patient') =>
        set({
          currentApp: app,
        }),
    }),
    {
      name: 'qfit-aura-storage',
    }
  )
);
