import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';
import { useAuthStore } from '../../../store/authStore';

export function OtpScreen({ route }) {
  const signUp = useAuthStore((state) => state.signUp);
  const signIn = useAuthStore((state) => state.signIn);
  const payload = route?.params || {};
  const [code, setCode] = useState(['', '', '', '', '', '']);

  const onDigit = (value, index) => {
    const onlyDigits = value.replace(/[^0-9]/g, '').slice(-1);
    const next = [...code];
    next[index] = onlyDigits;
    setCode(next);
  };

  const submitOtp = () => {
    if (payload?.name) {
      signUp({ name: payload.name, email: payload.email || 'traveler@aether.app' });
      return;
    }
    signIn({ email: payload?.email || 'traveler@aether.app' });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.body}>
        <Text style={styles.title}>Verify your phone</Text>
        <Text style={styles.subtitle}>We've sent a 6-digit code to +1 234 **** 89</Text>

        <View style={styles.row}>
          {code.map((digit, index) => (
            <Pressable key={index} style={styles.box}>
              <Text style={styles.boxText}>{digit || ''}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.pad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '<'].map((item, index) => (
            <Pressable
              key={index}
              style={styles.key}
              onPress={() => {
                if (item === '<') {
                  const next = [...code];
                  const lastIndex = next.findIndex((v) => v === '');
                  const pointer = lastIndex === -1 ? 5 : Math.max(lastIndex - 1, 0);
                  next[pointer] = '';
                  setCode(next);
                  return;
                }
                if (item === '') {
                  return;
                }
                const firstEmpty = code.findIndex((v) => v === '');
                if (firstEmpty === -1) {
                  return;
                }
                onDigit(String(item), firstEmpty);
              }}
            >
              <Text style={styles.keyText}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <PrimaryButton title="Verify & Continue" onPress={submitOtp} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontFamily: fonts.extrabold,
    marginTop: spacing.lg,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 13,
    fontFamily: fonts.medium,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  box: {
    width: 44,
    height: 54,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  boxText: {
    fontSize: 20,
    color: colors.text,
    fontFamily: fonts.bold,
  },
  pad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.sm,
    marginTop: spacing.md,
  },
  key: {
    width: '30%',
    aspectRatio: 1.7,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cardSoft,
  },
  keyText: {
    color: colors.text,
    fontSize: 22,
    fontFamily: fonts.semibold,
  },
});
