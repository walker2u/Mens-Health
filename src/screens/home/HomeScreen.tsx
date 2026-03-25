import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, typography } from '../../theme/colors';
import { MainTabParamList } from '../../navigation/MainTabs';
import { useUserStore } from '../../store/useUserStore';

type NavProp = NativeStackNavigationProp<MainTabParamList, 'HomeTab'>;

export const HomeScreen = () => {
  const navigation = useNavigation<NavProp>();
  const { streak } = useUserStore();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.title}>Ready to improve?</Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakIcon}>🔥</Text>
            <Text style={styles.streakText}>{streak}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.workoutCard} onPress={() => navigation.navigate('ProgramsTab')}>
          <Text style={styles.workoutLabel}>Daily Action</Text>
          <Text style={styles.workoutTitle}>Start Daily Workout</Text>
          <Text style={styles.workoutDesc}>10-15 min estimate</Text>
          <View style={styles.workoutBtn}><Text style={styles.workoutBtnText}>Let's Go</Text></View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Daily Tip</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Ashwagandha Power</Text>
          <Text style={styles.tipDesc}>Taking 300mg of Ashwagandha before bed can reduce stress levels and naturally support testosterone production.</Text>
        </View>

        <Text style={styles.disclaimer}>
          Consult a qualified medical professional for health concerns. This app is not a substitute for professional medical advice.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 24, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  greeting: { ...typography.body, color: colors.textMuted },
  title: { ...typography.h2, color: colors.textMain },
  streakBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  streakIcon: { fontSize: 16, marginRight: 6 },
  streakText: { ...typography.h3, color: colors.primary },
  workoutCard: { backgroundColor: colors.surface, padding: 24, borderRadius: 24, marginBottom: 32, borderWidth: 1, borderColor: colors.primary + '55' },
  workoutLabel: { ...typography.caption, color: colors.primary, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 },
  workoutTitle: { ...typography.h1, marginBottom: 8 },
  workoutDesc: { ...typography.body, marginBottom: 24 },
  workoutBtn: { backgroundColor: colors.primary, alignSelf: 'flex-start', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  workoutBtnText: { color: colors.background, fontWeight: '700' },
  sectionTitle: { ...typography.h3, marginBottom: 16 },
  tipCard: { backgroundColor: colors.surface, padding: 20, borderRadius: 16, marginBottom: 40 },
  tipTitle: { ...typography.h3, marginBottom: 8, color: colors.secondary },
  tipDesc: { ...typography.body, lineHeight: 22 },
  disclaimer: { ...typography.caption, color: colors.textMuted, textAlign: 'center', opacity: 0.6 },
});
