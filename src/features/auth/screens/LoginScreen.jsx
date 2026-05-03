import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { FormSection } from '../../../shared/components/FormSection';
import { TextField } from '../../../shared/components/TextField';
import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';
import { useAuthStore } from '../../../store/authStore';

export function LoginScreen({ navigation }) {
  const signIn = useAuthStore((state) => state.signIn);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });

  const canSubmit = email.trim().length > 0 && password.trim().length > 0;

  const validate = () => {
    const nextErrors = { email: '', password: '' };

    if (!email.trim()) {
      nextErrors.email = 'Введите email или телефон';
    }
    if (!password.trim()) {
      nextErrors.password = 'Введите пароль';
    } else if (password.trim().length < 6) {
      nextErrors.password = 'Неверный пароль';
    }

    setErrors(nextErrors);
    return !nextErrors.email && !nextErrors.password;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      signIn({ email: email.trim() });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.navigate('Welcome')} style={styles.iconButton}>
          <Ionicons name="chevron-back" size={18} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Please sign in to continue.</Text>

        <FormSection style={styles.form}>
          <TextField
            label="Email or Phone"
            placeholder="name@example.com"
            value={email}
            onChangeText={(value) => {
              setEmail(value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
            }}
            keyboardType="email-address"
            errorText={errors.email}
          />
          <TextField
            label="Password"
            placeholder="........"
            value={password}
            onChangeText={(value) => {
              setPassword(value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
            }}
            secureTextEntry
            rightIcon="eye-outline"
            errorText={errors.password}
          />

          <View style={styles.row}>
            <Pressable style={styles.remember} onPress={() => setRemember((v) => !v)}>
              <View style={[styles.checkbox, remember && styles.checkboxOn]}>
                {remember ? <Ionicons name="checkmark" size={12} color={colors.white} /> : null}
              </View>
              <Text style={styles.rememberText}>Remember me</Text>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.linkMini}>Forgot Password?</Text>
            </Pressable>
          </View>

          <PrimaryButton title="Log In" onPress={handleLogin} disabled={!canSubmit} busy={isSubmitting} />

          <View style={styles.separator}>
            <View style={styles.line} />
            <Text style={styles.separatorText}>OR LOG IN WITH</Text>
            <View style={styles.line} />
          </View>

          <View style={styles.socials}>
            <View style={styles.socialItem}>
              <PrimaryButton title="Google" variant="ghost" onPress={() => {}} />
            </View>
            <View style={styles.socialItem}>
              <PrimaryButton title="Apple" variant="ghost" onPress={() => {}} />
            </View>
          </View>
        </FormSection>

        <Pressable onPress={() => navigation.navigate('Register')}>
          <Text style={styles.footerText}>
            Don't have an account? <Text style={styles.link}>Sign Up</Text>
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
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    justifyContent: 'space-between',
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontFamily: fonts.extrabold,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  form: {
    gap: spacing.md,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  remember: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  rememberText: {
    color: colors.textMuted,
    fontSize: 12,
    fontFamily: fonts.medium,
  },
  linkMini: {
    color: colors.primary,
    fontSize: 12,
    fontFamily: fonts.bold,
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  separatorText: {
    color: colors.textMuted,
    fontSize: 10,
    letterSpacing: 0.5,
    fontFamily: fonts.bold,
  },
  socials: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  socialItem: {
    flex: 1,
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
