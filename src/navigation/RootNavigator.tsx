import React, { useEffect, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { PaywallScreen } from '../screens/shared/PaywallScreen';
import { PinLockScreen } from '../screens/shared/PinLockScreen';
import { useUserStore } from '../store/useUserStore';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const { isOnboardingComplete, isAuthenticated, hasPinSetup } = useUserStore();
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      // If app goes to background and user is fully authenticated, lock it
      if (nextAppState === 'background' && isAuthenticated && hasPinSetup) {
        setIsLocked(true);
      }
    });

    return () => {
      subscription.remove();
    };
  }, [isAuthenticated, hasPinSetup]);

  const appIsReady = isOnboardingComplete && isAuthenticated && hasPinSetup;

  const NavigationTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: colors.background,
      card: colors.surface,
      text: colors.textMain,
    },
  };

  /** Use PinLockScreen as an overlay if the app was sent to background and locked */
  if (isLocked) {
    return <PinLockScreen onUnlock={() => setIsLocked(false)} />;
  }

  return (
    <NavigationContainer theme={NavigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!appIsReady ? (
          <Stack.Screen name="Auth" component={AuthStack} />
        ) : (
          <Stack.Screen name="Main" component={MainTabs} />
        )}
        <Stack.Screen 
          name="Paywall" 
          component={PaywallScreen} 
          options={{ presentation: 'modal' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
