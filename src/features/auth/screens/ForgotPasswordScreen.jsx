import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { TextField } from '../../../shared/components/TextField';
import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

export function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Ionicons name="chevron-back" size={18} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.body}>
        <View style={styles.iconPlate}>
          <Ionicons name="lock-closed-outline" size={22} color={colors.primary} />
        </View>
        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>
          Enter your email or phone number and we'll send you a link to reset your password.
        </Text>

        <TextField
          label="Email or Phone"
          placeholder="e.g. name@example.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <PrimaryButton title="Send Reset Link" onPress={() => navigation.navigate('Otp', { email })} />

        <Pressable onPress={() => navigation.navigate('Login')}>
          <Text style={styles.footerText}>
            Remember your password? <Text style={styles.link}>Log In</Text>
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.cardSoft,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  iconPlate: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: '#E9F7FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontFamily: fonts.extrabold,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 20,
    fontFamily: fonts.medium,
  },
  footerText: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 13,
    fontFamily: fonts.medium,
    marginTop: spacing.md,
  },
  link: {
    color: colors.primary,
    fontFamily: fonts.bold,
  },
});
