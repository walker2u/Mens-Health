import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { colors, typography } from '../../theme/colors';
import { AuthStackParamList } from '../../navigation/AuthStack';

type PlanReadyProp = NativeStackNavigationProp<AuthStackParamList, 'PlanReady'>;

export const PlanReadyScreen = () => {
  const navigation = useNavigation<PlanReadyProp>();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Simulate plan building
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 2500);

    const navTimer = setTimeout(() => {
      navigation.replace('PhoneLogin');
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(navTimer);
    };
  }, [navigation]);

  return (
    <View style={styles.container}>
      {!isReady ? (
        <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.center}>
          <Text style={styles.title}>Analyzing Profile...</Text>
          <Text style={styles.subtitle}>Building your custom wellness plan.</Text>
        </Animated.View>
      ) : (
        <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.center}>
          <Text style={styles.readyTitle}>Your Plan is Ready!</Text>
          <Text style={styles.subtitle}>Let's secure your account to continue.</Text>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', padding: 24 },
  center: { alignItems: 'center' },
  title: { ...typography.h2, color: colors.textMuted, marginBottom: 12 },
  readyTitle: { ...typography.h1, color: colors.success, marginBottom: 12 },
  subtitle: { ...typography.body, textAlign: 'center' },
});
