import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '../theme/theme';

const controls = [
  { id: 'zoom-in', icon: 'add' },
  { id: 'zoom-out', icon: 'remove' },
  { id: 'locate', icon: 'locate' },
];

export function MapControls({ onPress }) {
  return (
    <View style={styles.wrap}>
      {controls.map((item) => (
        <Pressable
          key={item.id}
          style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
          onPress={() => onPress?.(item.id)}
        >
          <Ionicons name={item.icon} size={16} color={colors.text} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    right: spacing.sm,
    top: spacing.sm,
    gap: spacing.xs,
  },
  btn: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  btnPressed: {
    backgroundColor: colors.cardSoft,
  },
});
