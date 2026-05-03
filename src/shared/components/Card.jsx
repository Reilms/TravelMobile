import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '../theme/theme';

export function Card({ children, style, soft = false }) {
  return <View style={[styles.card, soft && styles.soft, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  soft: {
    backgroundColor: colors.cardSoft,
  },
});
