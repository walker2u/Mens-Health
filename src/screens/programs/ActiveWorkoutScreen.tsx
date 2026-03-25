import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../../navigation/MainTabs';
import { colors, typography } from '../../theme/colors';

type NavProp = NativeStackNavigationProp<MainStackParamList, 'ActiveWorkout'>;

export const ActiveWorkoutScreen = () => {
  const navigation = useNavigation<NavProp>();
  const [timeLeft, setTimeLeft] = useState(30); // 30s per set
  const [currentSet, setCurrentSet] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (isResting) {
            // End of rest
            setIsResting(false);
            setTimeLeft(30);
          } else {
            // End of set -> go to rest
            if (currentSet >= 3) {
               navigation.replace('WorkoutComplete');
            } else {
               setCurrentSet(s => s + 1);
               setIsResting(true);
               setTimeLeft(60);
            }
          }
          return 0; // Temp return 0, then reset above
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isResting, isPaused, currentSet, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.backBtn}>Cancel</Text></TouchableOpacity>
        <Text style={styles.setTitle}>Set {currentSet} of 3</Text>
        <View style={{width: 50}} />
      </View>

      <View style={styles.content}>
        <Text style={styles.exerciseName}>{isResting ? 'Rest' : 'Kegel Holds'}</Text>
        <Text style={styles.instructions}>{isResting ? 'Breathe deeply and relax.' : 'Hold the contraction tightly.'}</Text>
        
        <View style={styles.timerCircle}>
          <Text style={styles.timerText}>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</Text>
        </View>

        <TouchableOpacity 
          style={styles.actionBtn} 
          onPress={() => setIsPaused(!isPaused)}
        >
          <Text style={styles.actionText}>{isPaused ? 'Resume' : 'Pause'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24 },
  backBtn: { color: colors.textMuted },
  setTitle: { ...typography.h3 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  exerciseName: { ...typography.h1, color: colors.primary, marginBottom: 8 },
  instructions: { ...typography.body, marginBottom: 40 },
  timerCircle: { width: 250, height: 250, borderRadius: 125, borderWidth: 8, borderColor: colors.surface, justifyContent: 'center', alignItems: 'center', marginBottom: 40 },
  timerText: { ...typography.h1, fontSize: 48 },
  actionBtn: { backgroundColor: colors.surface, paddingHorizontal: 40, paddingVertical: 16, borderRadius: 30, borderWidth: 1, borderColor: colors.border },
  actionText: { ...typography.h3, color: colors.textMain },
});
