import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, typography } from '../../theme/colors';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { useUserStore } from '../../store/useUserStore';

type PhoneDest = NativeStackNavigationProp<AuthStackParamList, 'PhoneLogin'>;

export const PhoneLoginScreen = () => {
  const navigation = useNavigation<PhoneDest>();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  
  const { login, completeOnboarding } = useUserStore();

  const handleSendOtp = () => {
    if (phone.length >= 10) setStep('otp');
  };

  const handleVerify = () => {
    if (otp.length === 6) {
      completeOnboarding();
      login(); // authenticates the user
      // the RootNavigator will automatically show PinSetup next since hasPinSetup is false
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        {step === 'phone' ? (
          <View style={styles.formContainer}>
            <Text style={styles.title}>Welcome to Men's Health+</Text>
            <Text style={styles.desc}>Enter your phone number to get started. We will send a 6-digit OTP.</Text>
            
            <TextInput style={styles.input} placeholder="Phone Number" placeholderTextColor={colors.textMuted} keyboardType="phone-pad" value={phone} onChangeText={setPhone} maxLength={15} autoFocus />
            
            <TouchableOpacity style={styles.button} onPress={handleSendOtp} disabled={phone.length < 10}>
              <Text style={styles.buttonText}>Send OTP</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formContainer}>
            <Text style={styles.title}>Verify OTP</Text>
            <Text style={styles.desc}>Sent to {phone}</Text>
            
            <TextInput style={styles.input} placeholder="6-digit OTP" placeholderTextColor={colors.textMuted} keyboardType="number-pad" value={otp} onChangeText={setOtp} maxLength={6} autoFocus />
            
            <TouchableOpacity style={styles.button} onPress={handleVerify} disabled={otp.length !== 6}>
              <Text style={styles.buttonText}>Verify & Continue</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={{marginTop: 16}} onPress={() => setStep('phone')}>
              <Text style={{color: colors.primary, textAlign: 'center'}}>Edit Phone Number</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: 24, justifyContent: 'center' },
  formContainer: { width: '100%' },
  title: { ...typography.h1, marginBottom: 16 },
  desc: { ...typography.body, marginBottom: 32 },
  input: { backgroundColor: colors.surface, padding: 16, borderRadius: 12, ...typography.body, color: colors.textMain, marginBottom: 24, borderWidth: 1, borderColor: colors.border },
  button: { backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: colors.background, fontSize: 18, fontWeight: '700' },
});
