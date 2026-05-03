import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { colors, radius } from '../theme/theme';

export function MapMarker({ icon = 'navigate', active = true, style }) {
  return (
    <View style={[styles.pin, active && styles.pinActive, style]}>
      <Ionicons name={icon} size={15} color={active ? colors.primary : colors.textMuted} />
    </View>
  );
}

const styles = StyleSheet.create({
  pin: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  pinActive: {
    borderColor: colors.primarySoft,
  },
});
