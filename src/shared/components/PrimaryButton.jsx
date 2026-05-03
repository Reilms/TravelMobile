import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius, spacing } from '../theme/theme';

export function PrimaryButton({
  title,
  onPress,
  disabled,
  busy,
  loading,
  variant = 'primary',
  style,
  textStyle,
  leftSlot,
  rightSlot,
}) {
  const isLoading = Boolean(loading || busy);
  const isDisabled = disabled || isLoading;
  const isGhost = variant === 'ghost';
  const isDanger = variant === 'danger';

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      style={({ pressed }) => [
        styles.button,
        isGhost && styles.ghostButton,
        isDanger && styles.dangerButton,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color={isGhost ? colors.primary : colors.white} />
      ) : (
        <View style={styles.inner}>
          {leftSlot ? <View>{leftSlot}</View> : null}
          <Text style={[styles.label, isGhost && styles.ghostLabel, textStyle]}>{title}</Text>
          {rightSlot ? <View>{rightSlot}</View> : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  label: {
    color: colors.white,
    fontSize: 16,
    fontFamily: fonts.bold,
  },
  ghostButton: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dangerButton: {
    backgroundColor: colors.danger,
  },
  ghostLabel: {
    color: colors.text,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  disabled: {
    opacity: 0.6,
  },
  pressed: {
    transform: [{ scale: 0.99 }],
  },
});
