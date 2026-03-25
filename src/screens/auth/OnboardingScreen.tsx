import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { colors, typography } from '../../theme/colors';
import { AuthStackParamList } from '../../navigation/AuthStack';

const slides = [
  { id: 1, title: 'Science-Backed', desc: '1 in 3 men face PE, 52% face ED by 40. Start your journey with clinically proven methods.' },
  { id: 2, title: 'Real Results', desc: 'Build stamina and regain control over your sexual wellness in just 10 minutes a day.' },
  { id: 3, title: '100% Private', desc: 'Stealth notifications, biometric locks, and no identifiable data. Your secret is safe.' },
];

type OnboardingNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Onboarding'>;

export const OnboardingScreen = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      navigation.replace('Quiz');
    }
  };

  const slide = slides[currentIndex];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View 
          key={slide.id} 
          entering={FadeInRight.duration(400)} 
          exiting={FadeOutLeft.duration(300)}
          style={styles.slideContainer}
        >
          <View style={styles.placeholderImage}>
             <Text style={styles.imageText}>Icon {slide.id}</Text>
          </View>
          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.desc}>{slide.desc}</Text>
        </Animated.View>
      </View>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((_, idx) => (
            <View key={idx} style={[styles.dot, currentIndex === idx && styles.dotActive]} />
          ))}
        </View>
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>{currentIndex === slides.length - 1 ? 'Start Quiz' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, justifyContent: 'center', padding: 24 },
  slideContainer: { alignItems: 'center' },
  placeholderImage: { width: 200, height: 200, borderRadius: 100, backgroundColor: colors.surface, justifyContent: 'center', alignItems: 'center', marginBottom: 40, borderWidth: 2, borderColor: colors.primary },
  imageText: { color: colors.textMuted, fontSize: 16 },
  title: { ...typography.h1, textAlign: 'center', marginBottom: 16 },
  desc: { ...typography.body, textAlign: 'center', lineHeight: 24 },
  footer: { padding: 24, paddingBottom: 40 },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border, marginHorizontal: 4 },
  dotActive: { backgroundColor: colors.primary, width: 20 },
  button: { backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: colors.background, fontSize: 18, fontWeight: '700' },
});
