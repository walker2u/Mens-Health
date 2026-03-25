import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, typography } from '../../theme/colors';

export const PaywallScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
           <Text style={{color: colors.textMuted}}>Close</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Unlock Premium</Text>
        <Text style={styles.subtitle}>Get the most out of your training.</Text>
        <View style={styles.noAdsBadge}><Text style={styles.noAdsText}>No Ads — Ever.</Text></View>

        <TouchableOpacity style={styles.planCard}>
           <Text style={styles.planTitle}>Premium</Text>
           <Text style={styles.planPrice}>Rs. 299<Text style={{fontSize: 14}}>/mo</Text></Text>
           <Text style={styles.planFeature}>• All 4 Programs Unlocked</Text>
           <Text style={styles.planFeature}>• Advanced Analytics</Text>
           <Text style={styles.planFeature}>• Breathing Animator</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.planCard, styles.planExpert]}>
           <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
             <Text style={styles.planTitle}>Expert</Text>
             <View style={styles.popularBadge}><Text style={styles.popularText}>POPULAR</Text></View>
           </View>
           <Text style={styles.planPrice}>Rs. 599<Text style={{fontSize: 14}}>/mo</Text></Text>
           <Text style={styles.planFeature}>• Everything in Premium</Text>
           <Text style={styles.planFeature}>• 1:1 Video Consultation / mo</Text>
           <Text style={styles.planFeature}>• Personalized Diet Guide</Text>
        </TouchableOpacity>

      </ScrollView>

      <View style={styles.footer}>
         <TouchableOpacity style={styles.buyBtn}><Text style={styles.buyText}>Subscribe Now</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 24 },
  closeBtn: { alignSelf: 'flex-start', marginBottom: 20 },
  title: { ...typography.h1, color: colors.primary, marginBottom: 8 },
  subtitle: { ...typography.body, marginBottom: 16 },
  noAdsBadge: { alignSelf: 'flex-start', backgroundColor: colors.surface, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, marginBottom: 32 },
  noAdsText: { ...typography.caption, color: colors.success },
  planCard: { backgroundColor: colors.surface, padding: 24, borderRadius: 16, marginBottom: 20 },
  planExpert: { borderWidth: 2, borderColor: colors.primary },
  planTitle: { ...typography.h3, color: colors.textMain, marginBottom: 8 },
  planPrice: { ...typography.h1, color: colors.textMain, marginBottom: 16 },
  planFeature: { ...typography.body, color: colors.textMuted, marginBottom: 8 },
  popularBadge: { backgroundColor: colors.primary, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  popularText: { fontSize: 10, fontWeight: '700', color: colors.background },
  footer: { padding: 24 },
  buyBtn: { backgroundColor: colors.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  buyText: { color: colors.background, fontWeight: '700', fontSize: 16 },
});
