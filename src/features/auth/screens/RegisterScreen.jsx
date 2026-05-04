import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { FormSection } from '../../../shared/components/FormSection';
import { TextField } from '../../../shared/components/TextField';
import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

export function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({ name: '', email: '', password: '' });

  const canSubmit = name.trim().length > 0 && email.trim().length > 0 && password.trim().length > 0;

  const validate = () => {
    const nextErrors = { name: '', email: '', password: '' };

    if (!name.trim()) {
      nextErrors.name = 'Введите имя';
    }
    if (!email.trim()) {
      nextErrors.email = 'Введите email или телефон';
    }
    if (!password.trim()) {
      nextErrors.password = 'Введите пароль';
    } else if (password.trim().length < 6) {
      nextErrors.password = 'Пароль должен быть не короче 6 символов';
    }

    setErrors(nextErrors);
    return !nextErrors.name && !nextErrors.email && !nextErrors.password;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await Promise.resolve();
    } finally {
      setIsSubmitting(false);
    }

    navigation.navigate('Otp', { name: name.trim(), email: email.trim() });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Ionicons name="chevron-back" size={18} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Create your account</Text>
        <Text style={styles.subtitle}>Join us and start your adventure today.</Text>

        <FormSection style={styles.form}>
          <TextField
            label="Full Name"
            placeholder="John Doe"
            value={name}
            onChangeText={(value) => {
              setName(value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
            }}
            autoCapitalize="words"
            errorText={errors.name}
          />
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
            placeholder="StrongPass123"
            value={password}
            onChangeText={(value) => {
              setPassword(value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
            }}
            secureTextEntry
            rightIcon="eye-outline"
            errorText={errors.password}
          />

          <PrimaryButton title="Sign Up" onPress={handleRegister} disabled={!canSubmit} busy={isSubmitting} />

          <View style={styles.separator}>
            <View style={styles.line} />
            <Text style={styles.separatorText}>OR SIGN UP WITH</Text>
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

        <Pressable onPress={() => navigation.navigate('Login')}>
          <Text style={styles.footerText}>
            Already have an account? <Text style={styles.link}>Log In</Text>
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
    fontSize: 32,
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

