import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { colors, typography } from '../../theme/colors';
import { AuthStackParamList } from '../../navigation/AuthStack';

const questions = [
  { id: 'concern', title: 'What is your primary goal?', options: ['Control PE', 'Recover from ED', 'Build Stamina', 'General Wellness'] },
  { id: 'frequency', title: 'Activity Frequency?', options: ['Rarely', '1-2 times/week', '3-5 times/week', 'Daily'] },
  { id: 'age', title: 'What is your age group?', options: ['18-24', '25-34', '35-44', '45+'] },
  { id: 'stress', title: 'How are your stress levels?', options: ['Low', 'Moderate', 'High', 'Extremely High'] },
  { id: 'sleep', title: 'Average sleep hours?', options: ['Over 8 hours', '7-8 hours', '5-6 hours', 'Under 5 hours'] },
];

type QuizNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Quiz'>;

export const QuizScreen = () => {
  const navigation = useNavigation<QuizNavigationProp>();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleSelectOption = (option: string) => {
    const question = questions[currentStep];
    const newAnswers = { ...answers, [question.id]: option };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Save answers globally if needed
      navigation.replace('PlanReady');
    }
  };

  const question = questions[currentStep];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.progressBarBg}>
          <Animated.View style={[styles.progressBarFill, { width: `${((currentStep + 1) / questions.length) * 100}%` }]} />
        </View>
        <Text style={styles.stepText}>Step {currentStep + 1} of {questions.length}</Text>
      </View>

      <View style={styles.content}>
        <Animated.View key={question.id} entering={FadeInRight} exiting={FadeOutLeft} style={{flex: 1}}>
          <Text style={styles.title}>{question.title}</Text>
          <View style={styles.optionsContainer}>
            {question.options.map((opt, idx) => (
              <TouchableOpacity key={idx} style={styles.optionButton} onPress={() => handleSelectOption(opt)}>
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 24, paddingBottom: 10 },
  progressBarBg: { height: 6, backgroundColor: colors.surface, borderRadius: 3, overflow: 'hidden', marginBottom: 12 },
  progressBarFill: { height: '100%', backgroundColor: colors.primary },
  stepText: { ...typography.caption, textAlign: 'center' },
  content: { flex: 1, padding: 24 },
  title: { ...typography.h2, marginBottom: 32 },
  optionsContainer: { gap: 16 },
  optionButton: { backgroundColor: colors.surface, padding: 20, borderRadius: 16, borderWidth: 1, borderColor: colors.border },
  optionText: { ...typography.body, color: colors.textMain, fontWeight: '500' },
});
