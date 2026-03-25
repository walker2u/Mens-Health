import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/home/HomeScreen';
import { ProgramsScreen } from '../screens/programs/ProgramsScreen';
import { TrackerScreen } from '../screens/tracker/TrackerScreen';
import { LearnScreen } from '../screens/learn/LearnScreen';
import { ActiveWorkoutScreen } from '../screens/programs/ActiveWorkoutScreen';
import { BreathingTrainerScreen } from '../screens/programs/BreathingTrainerScreen';
import { WorkoutCompleteScreen } from '../screens/programs/WorkoutCompleteScreen';
import { colors } from '../theme/colors';

// Tab Navigator
export type MainTabParamList = {
  HomeTab: undefined;
  ProgramsTab: undefined;
  TrackerTab: undefined;
  LearnTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="ProgramsTab" component={ProgramsScreen} options={{ title: 'Programs' }} />
      <Tab.Screen name="TrackerTab" component={TrackerScreen} options={{ title: 'Tracker' }} />
      <Tab.Screen name="LearnTab" component={LearnScreen} options={{ title: 'Learn' }} />
    </Tab.Navigator>
  );
};

// Main Stack (Tabs + Modals/FullScreen Modals)
export type MainStackParamList = {
  Tabs: undefined;
  ActiveWorkout: undefined;
  BreathingTrainer: undefined;
  WorkoutComplete: undefined;
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export const MainTabs = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen name="ActiveWorkout" component={ActiveWorkoutScreen} options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="BreathingTrainer" component={BreathingTrainerScreen} options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="WorkoutComplete" component={WorkoutCompleteScreen} options={{ presentation: 'fullScreenModal' }} />
    </Stack.Navigator>
  );
};
