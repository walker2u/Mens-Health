import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '../screens/auth/SplashScreen';
import { OnboardingScreen } from '../screens/auth/OnboardingScreen';
import { QuizScreen } from '../screens/auth/QuizScreen';
import { PlanReadyScreen } from '../screens/auth/PlanReadyScreen';
import { PhoneLoginScreen } from '../screens/auth/PhoneLoginScreen';
import { PinSetupScreen } from '../screens/auth/PinSetupScreen';
import { useUserStore } from '../store/useUserStore';

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Quiz: undefined;
  PlanReady: undefined;
  PhoneLogin: undefined;
  PinSetup: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack = () => {
  const { isOnboardingComplete, isAuthenticated, hasPinSetup } = useUserStore();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isOnboardingComplete ? (
        <>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Quiz" component={QuizScreen} />
          <Stack.Screen name="PlanReady" component={PlanReadyScreen} />
        </>
      ) : !isAuthenticated ? (
        <Stack.Screen name="PhoneLogin" component={PhoneLoginScreen} />
      ) : !hasPinSetup ? (
        <Stack.Screen name="PinSetup" component={PinSetupScreen} />
      ) : null}
    </Stack.Navigator>
  );
};
