import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VictoryBar, VictoryChart, VictoryAxis } from 'victory-native';
import { colors, typography } from '../../theme/colors';
import { DailyCheckInModal } from './DailyCheckInModal';
import { useUserStore } from '../../store/useUserStore';

const dummyData = [
  { day: 'Mon', xp: 50 },
  { day: 'Tue', xp: 20 },
  { day: 'Wed', xp: 0 },
  { day: 'Thu', xp: 60 },
  { day: 'Fri', xp: 50 },
  { day: 'Sat', xp: 100 },
  { day: 'Sun', xp: 0 },
];

export const TrackerScreen = () => {
  const [showCheckIn, setShowCheckIn] = useState(false);
  const { xp, unlockedBadges } = useUserStore();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.title}>Progress</Text>
          <TouchableOpacity onPress={() => setShowCheckIn(true)} style={styles.checkInBtn}>
            <Text style={styles.checkInText}>Daily Check-in</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.xpCard}>
          <Text style={styles.xpLabel}>Total XP</Text>
          <Text style={styles.xpValue}>{xp}</Text>
        </View>

        <Text style={styles.sectionTitle}>Weekly Activity</Text>
        <View style={styles.chartContainer}>
          <VictoryChart height={250} padding={{ top: 20, bottom: 40, left: 40, right: 20 }}>
            <VictoryAxis style={{ axis: { stroke: colors.border }, tickLabels: { fill: colors.textMuted, fontSize: 12 } }} />
            <VictoryAxis dependentAxis style={{ axis: { stroke: colors.border }, tickLabels: { fill: colors.textMuted, fontSize: 12 } }} />
            <VictoryBar
              data={dummyData}
              x="day"
              y="xp"
              style={{ data: { fill: colors.primary } }}
              animate={{ duration: 500 }}
              cornerRadius={4}
              barWidth={20}
            />
          </VictoryChart>
        </View>

        <Text style={styles.sectionTitle}>Badges</Text>
        <View style={styles.badgesGrid}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <View key={i} style={[styles.badgeItem, unlockedBadges.includes(i.toString()) && styles.badgeUnlocked]}>
              <Text style={styles.badgeIcon}>{unlockedBadges.includes(i.toString()) ? '🏅' : '🔒'}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {showCheckIn && <DailyCheckInModal onClose={() => setShowCheckIn(false)} />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 24, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { ...typography.h1 },
  checkInBtn: { backgroundColor: colors.surface, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: colors.primary },
  checkInText: { color: colors.primary, fontWeight: '600' },
  xpCard: { backgroundColor: colors.surface, padding: 20, borderRadius: 16, marginBottom: 32, alignItems: 'center' },
  xpLabel: { ...typography.body, color: colors.textMuted, marginBottom: 8 },
  xpValue: { ...typography.h1, color: colors.success, fontSize: 40 },
  sectionTitle: { ...typography.h2, marginBottom: 16 },
  chartContainer: { backgroundColor: colors.surface, borderRadius: 16, marginBottom: 32, paddingRight: 10, borderWidth: 1, borderColor: colors.border },
  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between' },
  badgeItem: { width: '21%', aspectRatio: 1, backgroundColor: colors.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', opacity: 0.5 },
  badgeUnlocked: { opacity: 1, borderWidth: 1, borderColor: colors.primary },
  badgeIcon: { fontSize: 24 },
});
