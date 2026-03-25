import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { colors, typography } from '../../theme/colors';

export const DailyCheckInModal = ({ onClose }: { onClose: () => void }) => {
  const [energy, setEnergy] = useState<number | null>(null);

  return (
    <Modal transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.paper}>
          <Text style={styles.title}>Daily Check-in</Text>
          <Text style={styles.desc}>How are your energy levels today?</Text>
          
          <View style={styles.options}>
            {[1,2,3,4,5].map(opt => (
              <TouchableOpacity 
                key={opt} 
                style={[styles.optBtn, energy === opt && styles.optSelected]}
                onPress={() => setEnergy(opt)}
              >
                <Text style={styles.optText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity style={styles.saveBtn} onPress={onClose}>
            <Text style={styles.saveText}>Save Log</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  paper: { backgroundColor: colors.surface, borderRadius: 24, padding: 24, width: '100%' },
  title: { ...typography.h2, marginBottom: 8, textAlign: 'center' },
  desc: { ...typography.body, textAlign: 'center', marginBottom: 24 },
  options: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 },
  optBtn: { width: 50, height: 50, borderRadius: 25, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  optSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  optText: { ...typography.h3, color: colors.textMain },
  saveBtn: { backgroundColor: colors.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  saveText: { color: colors.background, fontWeight: '700', fontSize: 16 }
});
