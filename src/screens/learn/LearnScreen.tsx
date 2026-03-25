import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, typography } from '../../theme/colors';

const articles = [
  { id: 1, title: 'Understanding the Mind-Body Connection in ED', time: '5 min read' },
  { id: 2, title: 'Top 5 Foods to Naturally Boost Testosterone', time: '3 min read' },
];

const faqs = [
  { q: 'How long until I see results?', a: 'Most users report improvements in control within 2-3 weeks of daily practice.' },
  { q: 'Is my data private?', a: 'Yes. All data is encrypted and stored locally. We never share your information.' },
];

export const LearnScreen = () => {
  const navigation = useNavigation<any>();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.pageTitle}>Learn</Text>
        
        {/* Expert CTA */}
        <TouchableOpacity style={styles.expertCard} onPress={() => navigation.navigate('ExpertConsultation')}>
          <View style={{flex: 1}}>
            <Text style={styles.expertTitle}>Talk to an Expert</Text>
            <Text style={styles.expertDesc}>Book a 1:1 confidential video consultation with a certified urologist.</Text>
          </View>
          <Text style={styles.expertIcon}>👨‍⚕️</Text>
        </TouchableOpacity>

        {/* Articles */}
        <Text style={styles.sectionTitle}>Latest Articles</Text>
        {articles.map(art => (
          <TouchableOpacity key={art.id} style={styles.articleCard}>
             <Text style={styles.articleTitle}>{art.title}</Text>
             <Text style={styles.articleTime}>{art.time}</Text>
          </TouchableOpacity>
        ))}

        {/* FAQs */}
        <Text style={[styles.sectionTitle, {marginTop: 24}]}>Frequently Asked Questions</Text>
        {faqs.map((faq, idx) => (
          <TouchableOpacity key={idx} style={styles.faqCard} onPress={() => setExpandedFaq(expandedFaq === idx ? null : idx)}>
            <View style={styles.faqHeader}>
              <Text style={styles.faqQ}>{faq.q}</Text>
              <Text style={styles.faqIcon}>{expandedFaq === idx ? '−' : '+'}</Text>
            </View>
            {expandedFaq === idx && <Text style={styles.faqA}>{faq.a}</Text>}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 24, paddingBottom: 40 },
  pageTitle: { ...typography.h1, marginBottom: 24 },
  expertCard: { flexDirection: 'row', backgroundColor: colors.primary + '11', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: colors.primary, alignItems: 'center', marginBottom: 32 },
  expertTitle: { ...typography.h3, color: colors.primary, marginBottom: 4 },
  expertDesc: { ...typography.caption, color: colors.textMain, lineHeight: 18 },
  expertIcon: { fontSize: 40, marginLeft: 16 },
  sectionTitle: { ...typography.h2, marginBottom: 16 },
  articleCard: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: colors.secondary },
  articleTitle: { ...typography.body, color: colors.textMain, fontWeight: '600', marginBottom: 4 },
  articleTime: { ...typography.caption, color: colors.textMuted },
  faqCard: { backgroundColor: colors.surface, padding: 20, borderRadius: 12, marginBottom: 12 },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQ: { ...typography.body, color: colors.textMain, flex: 1, fontWeight: '500' },
  faqIcon: { ...typography.h2, color: colors.textMuted, marginLeft: 16 },
  faqA: { ...typography.body, color: colors.textMuted, marginTop: 12, lineHeight: 22 },
});
