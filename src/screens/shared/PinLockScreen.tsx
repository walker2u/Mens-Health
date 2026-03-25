import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography } from '../../theme/colors';

interface Props {
  onUnlock: () => void;
}

export const PinLockScreen = ({ onUnlock }: Props) => {
  const [pin, setPin] = useState('');

  const handlePress = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) {
        // Mock verification
        setTimeout(() => {
          onUnlock();
          setPin('');
        }, 300);
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Enter PIN</Text>
        <Text style={styles.desc}>Authentication required</Text>
        
        <View style={styles.dotsContainer}>
          {[...Array(4)].map((_, i) => (
            <View key={i} style={[styles.dot, i < pin.length && styles.dotFilled]} />
          ))}
        </View>

        <View style={styles.numpad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'fingerprint', 0, 'delete'].map((item, idx) => (
            <TouchableOpacity key={idx} style={styles.numKey} onPress={() => {
              if (item === 'delete') handleDelete();
              else if (typeof item === 'number') handlePress(item.toString());
            }}>
              <Text style={styles.numText}>
                {item === 'delete' ? '⌫' : item === 'fingerprint' ? '◉' : item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, zIndex: 9999 },
  content: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  title: { ...typography.h2, marginBottom: 8 },
  desc: { ...typography.body, color: colors.error, marginBottom: 40 },
  dotsContainer: { flexDirection: 'row', gap: 20, marginBottom: 60 },
  dot: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.border },
  dotFilled: { backgroundColor: colors.primary, borderColor: colors.primary },
  numpad: { flexDirection: 'row', flexWrap: 'wrap', width: 280, justifyContent: 'center', gap: 20 },
  numKey: { width: 70, height: 70, borderRadius: 35, backgroundColor: colors.surface, justifyContent: 'center', alignItems: 'center' },
  numText: { ...typography.h2, color: colors.textMain },
});
