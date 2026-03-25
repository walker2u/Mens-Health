import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors, typography } from '../../theme/colors';
import { MainStackParamList } from '../../navigation/MainTabs';
import { useUserStore } from '../../store/useUserStore';

type NavProp = NativeStackNavigationProp<MainStackParamList, 'WorkoutComplete'>;

export const WorkoutCompleteScreen = () => {
  const navigation = useNavigation<NavProp>();
  const { addXp, incrementStreak } = useUserStore();

  useEffect(() => {
    addXp(50);
    incrementStreak();
  }, [addXp, incrementStreak]);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View entering={FadeInDown.duration(800)} style={styles.content}>
        <Text style={styles.icon}>🏆</Text>
        <Text style={styles.title}>Workout Complete!</Text>
        <Text style={styles.subtitle}>You earned +50 XP and increased your streak.</Text>
        
        <View style={styles.statsCard}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Time Spent</Text>
            <Text style={styles.statValue}>12m 30s</Text>
          </View>
          <View style={styles.statLine} />
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total XP</Text>
            <Text style={styles.statValue}>+50 XP</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.doneBtn} onPress={() => navigation.navigate('Tabs')}>
          <Text style={styles.doneBtnText}>Return to Dashboard</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  icon: { fontSize: 80, marginBottom: 24 },
  title: { ...typography.h1, color: colors.success, marginBottom: 12 },
  subtitle: { ...typography.body, textAlign: 'center', marginBottom: 40 },
  statsCard: { flexDirection: 'row', backgroundColor: colors.surface, padding: 24, borderRadius: 16, width: '100%', marginBottom: 60, borderWidth: 1, borderColor: colors.border },
  statBox: { flex: 1, alignItems: 'center' },
  statLine: { width: 1, backgroundColor: colors.border },
  statLabel: { ...typography.caption, color: colors.textMuted, marginBottom: 8 },
  statValue: { ...typography.h2, color: colors.textMain },
  doneBtn: { backgroundColor: colors.primary, width: '100%', padding: 16, borderRadius: 12, alignItems: 'center' },
  doneBtnText: { color: colors.background, fontSize: 18, fontWeight: '700' },
});
