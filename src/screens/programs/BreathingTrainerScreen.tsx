import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing, withRepeat, withSequence, interpolateColor } from 'react-native-reanimated';
import { colors, typography } from '../../theme/colors';

export const BreathingTrainerScreen = () => {
  const navigation = useNavigation();
  const [isActive, setIsActive] = useState(false);
  
  const scale = useSharedValue(1);

  const startBreathing = () => {
    setIsActive(true);
    // 4-7-8 method
    scale.value = withRepeat(
      withSequence(
        withTiming(2, { duration: 4000, easing: Easing.inOut(Easing.ease) }), // Inhale (4s)
        withTiming(2, { duration: 7000 }), // Hold (7s)
        withTiming(1, { duration: 8000, easing: Easing.inOut(Easing.ease) })  // Exhale (8s)
      ), 
      -1, false
    );
  };

  const stopBreathing = () => {
    setIsActive(false);
    scale.value = withTiming(1);
  };

  const animatedCircleStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      backgroundColor: interpolateColor(
        scale.value,
        [1, 2],
        ['rgba(0, 240, 255, 0.2)', 'rgba(0, 240, 255, 0.6)']
      )
    };
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeBtn}>Close</Text>
        </TouchableOpacity>
        <Text style={styles.title}>4-7-8 Breathing</Text>
        <View style={{width: 50}} />
      </View>

      <View style={styles.content}>
        <View style={styles.circleContainer}>
           <Animated.View style={[styles.circle, animatedCircleStyle]} />
           <View style={styles.innerCircle}>
             <Text style={styles.phaseText}>{isActive ? 'Breathe' : 'Ready'}</Text>
           </View>
        </View>
      </View>

      <View style={styles.footer}>
         <TouchableOpacity style={styles.btn} onPress={isActive ? stopBreathing : startBreathing}>
           <Text style={styles.btnText}>{isActive ? 'Stop' : 'Start Session'}</Text>
         </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 24, alignItems: 'center' },
  closeBtn: { color: colors.textMuted },
  title: { ...typography.h3 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  circleContainer: { width: 300, height: 300, justifyContent: 'center', alignItems: 'center' },
  circle: { position: 'absolute', width: 100, height: 100, borderRadius: 50 },
  innerCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: colors.surface, justifyContent: 'center', alignItems: 'center', elevation: 10, shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10 },
  phaseText: { ...typography.h3, color: colors.textMain },
  footer: { padding: 40, alignItems: 'center' },
  btn: { backgroundColor: colors.primary, paddingHorizontal: 40, paddingVertical: 16, borderRadius: 30 },
  btnText: { color: colors.background, fontWeight: '700', fontSize: 18 }
});
