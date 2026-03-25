import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography } from '../../theme/colors';

interface Props {
  program: any;
  onClose: () => void;
  onStart: () => void;
}

export const ExerciseDetailModal = ({ program, onClose, onStart }: Props) => {
  if (!program) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.paper}>
        <ScrollView style={styles.scroll}>
          <Text style={styles.title}>{program.title}</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>{program.tag}</Text></View>
          
          <Text style={styles.sectionTitle}>Benefits</Text>
          <Text style={styles.body}>• Improves blood flow{'\n'}• Decreases performance anxiety{'\n'}• Builds pelvic floor strength</Text>

          <Text style={styles.sectionTitle}>Exercises Today</Text>
          {['Kegel Holds - 3 sets x 30s', 'Reverse Kegels - 3 sets x 15s', 'Hip Bridges - 3 sets x 12 reps'].map((ex, i) => (
             <View key={i} style={styles.exerciseRow}>
                <View style={styles.exDot} />
                <Text style={styles.exText}>{ex}</Text>
             </View>
          ))}
        </ScrollView>
        <View style={styles.footer}>
          <TouchableOpacity style={styles.secondaryBtn} onPress={onClose}>
            <Text style={styles.secondaryText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.primaryBtn} onPress={onStart}>
            <Text style={styles.primaryText}>Start Workout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  paper: { backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, height: '80%', padding: 24, paddingBottom: 40 },
  scroll: { flex: 1 },
  title: { ...typography.h1, marginBottom: 16 },
  badge: { alignSelf: 'flex-start', backgroundColor: colors.primary + '33', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, marginBottom: 32 },
  badgeText: { ...typography.caption, color: colors.primary, fontWeight: '700' },
  sectionTitle: { ...typography.h3, marginBottom: 12 },
  body: { ...typography.body, marginBottom: 32, lineHeight: 24 },
  exerciseRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  exDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.textMuted, marginRight: 12 },
  exText: { ...typography.body, color: colors.textMain },
  footer: { flexDirection: 'row', gap: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.border },
  primaryBtn: { flex: 2, backgroundColor: colors.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  primaryText: { color: colors.background, fontWeight: '700', fontSize: 16 },
  secondaryBtn: { flex: 1, backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border, padding: 16, borderRadius: 12, alignItems: 'center' },
  secondaryText: { color: colors.textMain, fontWeight: '700', fontSize: 16 },
});
