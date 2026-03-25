import React, { useState } from 'react';
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, typography } from '../../theme/colors';
import { MainStackParamList } from '../../navigation/MainTabs';
import { ExerciseDetailModal } from './ExerciseDetailModal';

type NavProp = NativeStackNavigationProp<MainStackParamList, 'Tabs'>;

const programs = [
  { id: 'pe', title: '7-Day PE Control', desc: '4 exercises/day', tag: 'Beginner' },
  { id: 'ed', title: 'ED Recovery Plan', desc: '14 days • 5 exercises/day', tag: 'Intermediate' },
  { id: 'stamina', title: 'Stamina Boost', desc: '21 days • 6 exercises/day', tag: 'Advanced' },
  { id: 'yoga', title: 'Yoga for Men', desc: '10 days • 4 exercises/day', tag: 'All Levels' },
];

export const ProgramsScreen = () => {
  const navigation = useNavigation<NavProp>();
  const [selectedProgram, setSelectedProgram] = useState<any>(null);

  const startWorkout = () => {
    setSelectedProgram(null);
    navigation.navigate('ActiveWorkout');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Programs</Text>
        <Text style={styles.subtitle}>Choose a path to start your journey.</Text>
      </View>
      
      <FlatList
        data={programs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => setSelectedProgram(item)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <View style={styles.badge}><Text style={styles.badgeText}>{item.tag}</Text></View>
            </View>
            <Text style={styles.cardDesc}>{item.desc}</Text>
            <TouchableOpacity style={styles.actionBtn} onPress={() => setSelectedProgram(item)}>
               <Text style={styles.actionText}>View Detail</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      <Modal animationType="slide" transparent={true} visible={!!selectedProgram} onRequestClose={() => setSelectedProgram(null)}>
        <ExerciseDetailModal 
          program={selectedProgram} 
          onClose={() => setSelectedProgram(null)} 
          onStart={startWorkout} 
        />
      </Modal>

      <TouchableOpacity style={styles.floatingBtn} onPress={() => navigation.navigate('BreathingTrainer')}>
        <Text style={styles.floatingText}>Deep Breathing</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 24, paddingBottom: 10 },
  title: { ...typography.h1 },
  subtitle: { ...typography.body, marginTop: 4 },
  list: { padding: 24, gap: 16 },
  card: { backgroundColor: colors.surface, padding: 20, borderRadius: 16, borderWidth: 1, borderColor: colors.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  cardTitle: { ...typography.h3, flex: 1, color: colors.textMain },
  badge: { backgroundColor: colors.textMuted + '33', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { ...typography.caption, color: colors.primary },
  cardDesc: { ...typography.body, marginBottom: 20 },
  actionBtn: { alignSelf: 'flex-start' },
  actionText: { color: colors.primary, fontWeight: '600' },
  floatingBtn: { position: 'absolute', bottom: 20, right: 20, backgroundColor: colors.primary, padding: 16, borderRadius: 30, elevation: 5, shadowColor: '#000', shadowOffset: {width:0, height:2}, shadowOpacity: 0.3 },
  floatingText: { color: colors.background, fontWeight: '700' },
});
