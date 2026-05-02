import AsyncStorage from '@react-native-async-storage/async-storage';
const { create } = require('zustand');
const { createJSONStorage, persist } = require('zustand/middleware');

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      isHydrated: false,
      setHydrated: (value) => set({ isHydrated: value }),
      signIn: ({ email }) =>
        set({
          token: `token-${Date.now()}`,
          user: {
            email,
            name: email?.split('@')[0] || 'Traveler',
          },
        }),
      signUp: ({ name, email }) =>
        set({
          token: `token-${Date.now()}`,
          user: {
            name: name || 'Traveler',
            email,
          },
        }),
      signOut: () => set({ token: null, user: null }),
    }),
    {
      name: 'travel-auth',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
