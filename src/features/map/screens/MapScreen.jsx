import { Ionicons } from '@expo/vector-icons';
import { Image, ImageBackground, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

export function MapScreen() {
  const openNavigation = async () => {
    const url = 'https://www.google.com/maps/search/?api=1&query=42.4333,77.2500';
    await Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.mapArea}>
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1464822759844-d150baec93f5?auto=format&fit=crop&w=1200&q=80' }}
          style={styles.topVisual}
          imageStyle={styles.topVisualImage}
        />

        <View style={styles.topRow}>
          <View style={styles.search}>
            <Ionicons name="search" size={18} color={colors.textMuted} />
            <Text style={styles.searchText}>Search destinations...</Text>
          </View>
          <Pressable style={styles.iconBtn}>
            <Ionicons name="options-outline" size={18} color={colors.dark} />
          </Pressable>
        </View>

        <View style={styles.mapPlaceholder}>
          <Ionicons name="map-outline" size={30} color={colors.tabInactive} />
          <Text style={styles.mapPlaceholderTitle}>Map area</Text>
          <Text style={styles.mapPlaceholderText}>Оставлено пустым под реальную карту</Text>
          <Pressable style={styles.navBtn} onPress={openNavigation}>
            <Text style={styles.navBtnText}>Open Navigation</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.bottomCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=400&q=80' }}
            style={styles.bottomImage}
          />
          <View style={styles.bottomBody}>
            <View style={styles.titleRow}>
              <Text style={styles.cardTitle}>Issyk-Kul Lake Adventure</Text>
              <Ionicons name="heart" size={16} color={colors.tabInactive} />
            </View>
            <Text style={styles.cardMeta}>★ 4.8  •  Chuy Region</Text>
            <View style={styles.cardRow}>
              <Text style={styles.price}>$199</Text>
              <Pressable style={styles.viewBtn}>
                <Text style={styles.viewText}>View details</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <Text style={styles.aboutTitle}>About Issyk-Kul</Text>
        <Text style={styles.aboutText}>
          The world's second largest alpine lake, surrounded by the stunning Tian Shan...
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.mapSurface,
  },
  mapArea: {
    flex: 1,
    backgroundColor: colors.mapArea,
    position: 'relative',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  topVisual: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 150,
  },
  topVisualImage: {
    opacity: 0.35,
  },
  topRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  search: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    ...(Platform.OS === 'web'
      ? { boxShadow: '0px 8px 18px rgba(0,0,0,0.10)' }
      : {
          shadowColor: colors.dark,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.1,
          shadowRadius: 18,
          elevation: 4,
        }),
  },
  searchText: {
    color: colors.tabInactive,
    fontFamily: fonts.medium,
    fontSize: 16,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPlaceholder: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    top: 92,
    bottom: 92,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  mapPlaceholderTitle: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 14,
  },
  mapPlaceholderText: {
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 11,
  },
  navBtn: {
    marginTop: spacing.xs,
    backgroundColor: colors.dark,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  navBtnText: {
    color: colors.white,
    fontFamily: fonts.semibold,
    fontSize: 12,
  },
  ghostBtn: {
    backgroundColor: colors.cardSoft,
  },
  rightTools: {
    position: 'absolute',
    right: spacing.md,
    top: 110,
    gap: spacing.sm,
  },
  markerBishkek: {
    position: 'absolute',
    left: '35%',
    top: '46%',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  smallPin: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallLabel: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    color: colors.textMuted,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  bottomCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  bottomImage: {
    width: 82,
    height: 82,
    borderRadius: spacing.sm,
  },
  bottomBody: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.xs,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontFamily: fonts.bold,
    flex: 1,
  },
  cardMeta: {
    color: colors.textMuted,
    fontSize: 13,
    fontFamily: fonts.medium,
    marginTop: spacing.xs,
  },
  cardRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    color: colors.primary,
    fontFamily: fonts.bold,
    fontSize: 32,
  },
  viewBtn: {
    backgroundColor: colors.dark,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  viewText: {
    color: colors.white,
    fontFamily: fonts.semibold,
    fontSize: 14,
  },
  aboutTitle: {
    marginTop: spacing.md,
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 28,
  },
  aboutText: {
    marginTop: spacing.xs,
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 20,
  },
});
