import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts, spacing } from '../theme/theme';

export function FormSection({ title, subtitle, children, style }) {
  return (
    <View style={[styles.wrap, style]}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontFamily: fonts.bold,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 13,
    fontFamily: fonts.medium,
  },
  content: {
    gap: spacing.md,
  },
});
