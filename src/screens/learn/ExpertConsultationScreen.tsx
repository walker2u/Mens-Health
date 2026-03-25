import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, typography } from '../../theme/colors';

export const ExpertConsultationScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.backBtn}>Back</Text></TouchableOpacity>
        
        <View style={styles.header}>
          <Text style={styles.title}>Expert Consultation</Text>
          <Text style={styles.subtitle}>Get personalized, highly confidential advice from certified professionals.</Text>
        </View>

        <View style={styles.card}>
           <Text style={styles.price}>Rs. 599 / session</Text>
           <Text style={styles.feature}>✓ 30-min Video Call</Text>
           <Text style={styles.feature}>✓ Personalized Diet Plan</Text>
           <Text style={styles.feature}>✓ Progress Review</Text>
           <Text style={styles.feature}>✓ Prescription (if applicable)</Text>
        </View>

        <TouchableOpacity style={styles.bookBtn} onPress={() => navigation.navigate('Paywall')}>
           <Text style={styles.bookText}>Schedule Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 24 },
  backBtn: { color: colors.textMuted, marginBottom: 24 },
  header: { marginBottom: 32 },
  title: { ...typography.h1, marginBottom: 8 },
  subtitle: { ...typography.body },
  card: { backgroundColor: colors.surface, padding: 24, borderRadius: 16, borderWidth: 1, borderColor: colors.primary, marginBottom: 32 },
  price: { ...typography.h2, color: colors.primary, marginBottom: 20 },
  feature: { ...typography.body, color: colors.textMain, marginBottom: 12 },
  bookBtn: { backgroundColor: colors.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  bookText: { color: colors.background, fontWeight: '700', fontSize: 16 }
});
