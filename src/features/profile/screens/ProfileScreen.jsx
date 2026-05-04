import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { Animated, Easing, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';
import { useAuthStore } from '../../../store/authStore';

export function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;

  const handleSignOut = () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    Animated.timing(progress, {
      toValue: 1,
      duration: 520,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== 'web',
    }).start(() => {
      signOut();
      progress.setValue(0);
      setIsLoggingOut(false);
    });
  };

  const personTranslateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 34],
  });
  const personOpacity = progress.interpolate({
    inputRange: [0, 0.75, 1],
    outputRange: [1, 1, 0],
  });
  const doorScale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.86],
  });
  const textScale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.04],
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topCard}>
          <Image source={{ uri: 'https://i.pravatar.cc/160?img=25' }} style={styles.avatar} />
          <Text style={styles.name}>{user?.name || 'Traveler'}</Text>
          <Text style={styles.email}>{user?.email || 'traveler@aether.app'}</Text>
        </View>

        <View style={styles.menuCard}>
          {[
            ['person-outline', 'Personal information'],
            ['card-outline', 'Payment methods'],
            ['notifications-outline', 'Notifications'],
            ['help-circle-outline', 'Help center'],
          ].map(([icon, label]) => (
            <Pressable key={label} style={styles.menuItem}>
              <View style={styles.menuLeft}>
                <Ionicons name={icon} size={17} color={colors.text} />
                <Text style={styles.menuText}>{label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </Pressable>
          ))}
        </View>

        <Pressable onPress={handleSignOut} style={styles.logoutBtn} disabled={isLoggingOut}>
          <Animated.Text style={[styles.logoutText, { transform: [{ scale: textScale }] }]}>
            {isLoggingOut ? 'Logging Out...' : 'Sign Out'}
          </Animated.Text>

          <Animated.View
            style={[
              styles.personWrap,
              {
                opacity: personOpacity,
                transform: [{ translateX: personTranslateX }],
              },
            ]}
          >
            <Ionicons name="walk" size={22} color={colors.text} />
          </Animated.View>

          <Animated.View style={[styles.door, { transform: [{ scale: doorScale }] }]}>
            <View style={styles.doorInner} />
          </Animated.View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    gap: spacing.md,
  },
  topCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    alignItems: 'center',
    padding: spacing.lg,
    gap: 6,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  name: {
    color: colors.text,
    fontFamily: fonts.extrabold,
    fontSize: 24,
  },
  email: {
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 13,
  },
  menuCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  menuItem: {
    minHeight: 54,
    paddingHorizontal: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuText: {
    color: colors.text,
    fontSize: 14,
    fontFamily: fonts.semibold,
  },
  logoutBtn: {
    height: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoutText: {
    color: colors.primary,
    fontSize: 20,
    marginLeft: 110,
    height: '70%',
    fontFamily: fonts.bold,
  },
  personWrap: {
    position: 'absolute',
    right: 52,
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  door: {
    width: 24,
    height: 30,
    borderRadius: 4,
    backgroundColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doorInner: {
    width: 2,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    alignSelf: 'flex-end',
    marginRight: 4,
  },
});
