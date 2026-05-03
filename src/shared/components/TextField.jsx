import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, fonts, radius, spacing } from '../theme/theme';

export function TextField({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  autoCapitalize = 'none',
  rightIcon,
  onRightPress,
  helperText,
  errorText,
  disabled = false,
  loading = false,
  containerStyle,
  inputProps,
}) {
  const hasError = Boolean(errorText);
  const isDisabled = disabled || loading;

  return (
    <View style={[styles.wrap, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrap, hasError && styles.inputWrapError, isDisabled && styles.inputWrapDisabled]}>
        <TextInput
          style={[styles.input, isDisabled && styles.inputDisabled]}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          editable={!isDisabled}
          {...inputProps}
        />
        {loading ? <ActivityIndicator size="small" color={colors.primary} /> : null}
        {rightIcon ? (
          <Pressable onPress={onRightPress} hitSlop={10} disabled={isDisabled}>
            <Ionicons name={rightIcon} size={18} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {hasError ? <Text style={styles.errorText}>{errorText}</Text> : null}
      {!hasError && helperText ? <Text style={styles.helperText}>{helperText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xs,
  },
  label: {
    color: colors.textMuted,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    fontFamily: fonts.bold,
  },
  inputWrap: {
    minHeight: 50,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    backgroundColor: colors.cardSoft,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  inputWrapError: {
    borderColor: colors.danger,
  },
  inputWrapDisabled: {
    opacity: 0.65,
  },
  input: {
    color: colors.text,
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.medium,
  },
  inputDisabled: {
    color: colors.textMuted,
  },
  helperText: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  errorText: {
    color: colors.danger,
    fontSize: 11,
    fontFamily: fonts.semibold,
  },
});
