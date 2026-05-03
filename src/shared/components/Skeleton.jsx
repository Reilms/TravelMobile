import { Animated, StyleSheet, View } from 'react-native';
import { useEffect, useRef } from 'react';

import { colors, radius, spacing } from '../theme/theme';

export function Skeleton({ width = '100%', height = 14, borderRadius = radius.sm, style }) {
  const opacity = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.85,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    pulse.start();

    return () => pulse.stop();
  }, [opacity]);

  return <Animated.View style={[styles.base, { width, height, borderRadius, opacity }, style]} />;
}

export function SkeletonTourCard({ style }) {
  return (
    <View style={[styles.tourCard, style]}>
      <Skeleton height={120} borderRadius={spacing.xxs} />
      <View style={styles.tourBody}>
        <Skeleton height={16} width="72%" />
        <Skeleton height={12} width="90%" />
        <Skeleton height={12} width="38%" />
      </View>
    </View>
  );
}

export function SkeletonProfileRow({ style }) {
  return (
    <View style={[styles.profileRow, style]}>
      <Skeleton width={40} height={40} borderRadius={radius.pill} />
      <View style={styles.profileBody}>
        <Skeleton height={12} width="60%" />
        <Skeleton height={10} width="40%" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.border,
  },
  tourCard: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.whiteAlpha90,
    overflow: 'hidden',
  },
  tourBody: {
    padding: spacing.md,
    gap: spacing.xs,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  profileBody: {
    flex: 1,
    gap: spacing.xs,
  },
});
