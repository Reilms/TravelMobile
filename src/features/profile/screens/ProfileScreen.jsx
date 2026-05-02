import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';
import { useAuthStore } from '../../../store/authStore';

export function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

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

        <PrimaryButton title="Sign Out" variant="ghost" onPress={signOut} />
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
});
