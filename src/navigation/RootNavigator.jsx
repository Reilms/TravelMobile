import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useEffect } from 'react';

import { LoadingScreen } from '../shared/screens/LoadingScreen';
import { colors } from '../shared/theme/theme';
import { useAuthStore } from '../store/authStore';
import { AppStack } from './AppStack';
import { AuthStack } from './AuthStack';

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.card,
    border: colors.border,
    text: colors.text,
    primary: colors.primary,
  },
};

export function RootNavigator() {
  const token = useAuthStore((state) => state.token);
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const setHydrated = useAuthStore((state) => state.setHydrated);

  useEffect(() => {
    let timeoutId;

    const restoreSession = async () => {
      try {
        if (useAuthStore.persist && !useAuthStore.persist.hasHydrated()) {
          await useAuthStore.persist.rehydrate();
        }
      } catch (_error) {
        // Ignore hydration errors and continue app boot.
      } finally {
        timeoutId = setTimeout(() => {
          setHydrated(true);
        }, 1200);
      }
    };

    restoreSession();

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [setHydrated]);

  if (!isHydrated) {
    return <LoadingScreen />;
  }

  return <NavigationContainer theme={navTheme}>{token ? <AppStack /> : <AuthStack />}</NavigationContainer>;
}
