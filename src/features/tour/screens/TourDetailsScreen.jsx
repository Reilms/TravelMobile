import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { Animated, Easing, ImageBackground, Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

const heroImage =
  'https://images.unsplash.com/photo-1464822759844-d150baec93f5?auto=format&fit=crop&w=1200&q=80';

export function TourDetailsScreen({ navigation }) {
  const [shareOpen, setShareOpen] = useState(false);
  const shareAnim = useRef(new Animated.Value(0)).current;

  const toggleShare = () => {
    const next = !shareOpen;
    setShareOpen(next);
    Animated.timing(shareAnim, {
      toValue: next ? 1 : 0,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  const openNavigation = async () => {
    const url = 'https://www.google.com/maps/search/?api=1&query=42.4333,77.2500';
    await Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.heroWrap}>
          <ImageBackground source={{ uri: heroImage }} style={styles.hero} imageStyle={styles.heroImage}>
            <View style={styles.heroOverlay}>
              <View style={styles.heroHead}>
                <Pressable style={styles.headBtn} onPress={() => navigation.goBack()}>
                  <Ionicons name="chevron-back" size={16} color={colors.text} />
                </Pressable>
                <View style={styles.heroActions}>
                  <Pressable style={styles.headBtn}>
                    <Ionicons name="heart-outline" size={15} color={colors.text} />
                  </Pressable>
                  <View style={styles.shareWrap}>
                    {!shareOpen ? (
                      <Pressable style={[styles.headBtn, shareOpen && styles.shareHeadBtnActive]} onPress={toggleShare}>
                        <Ionicons name="share-social-outline" size={15} color={colors.text} />
                      </Pressable>
                    ) : null}

                    <Animated.View
                      pointerEvents={shareOpen ? 'auto' : 'none'}
                      style={[
                        styles.shareMenu,
                        {
                          opacity: shareAnim,
                          transform: [
                            {
                              translateY: shareAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [-10, 0],
                              }),
                            },
                            {
                              scale: shareAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [0.95, 1],
                              }),
                            },
                          ],
                        },
                      ]}
                    >
                      <Pressable style={styles.shareItem}>
                        <Ionicons name="paper-plane-outline" size={16} color={colors.text} />
                      </Pressable>
                      <Pressable style={styles.shareItem}>
                        <Ionicons name="logo-whatsapp" size={16} color={colors.text} />
                      </Pressable>
                      <Pressable style={styles.shareItem}>
                        <Ionicons name="logo-instagram" size={16} color={colors.text} />
                      </Pressable>
                      <Pressable style={styles.shareItem}>
                        <Ionicons name="ellipsis-horizontal" size={16} color={colors.text} />
                      </Pressable>
                    </Animated.View>
                  </View>
                </View>
              </View>

              {shareOpen ? <Pressable style={styles.shareBackdrop} onPress={toggleShare} /> : null}
            </View>
          </ImageBackground>

          <View style={styles.summaryCard}>
            <View style={styles.summaryTop}>
              <View style={styles.summaryMain}>
                <Text style={styles.summaryTitle}>Song-Kul Lake Horse Trek</Text>
                <View style={styles.metaRow}>
                  <Ionicons name="location-sharp" size={10} color={colors.primary} />
                  <Text style={styles.metaText}>Naryn Region</Text>
                  <View style={styles.dot} />
                  <Ionicons name="time-outline" size={10} color={colors.success} />
                  <Text style={styles.metaText}>3 Day</Text>
                </View>
              </View>
              <View style={styles.ratingPill}>
                <Ionicons name="star" size={11} color={colors.star} />
                <Text style={styles.ratingText}>4.9</Text>
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.blockTitle}>Experience</Text>
        <Text style={styles.blockText}>
          "Wake up to the whisper of mountain winds and the gentle neighing of nomadic horses.
          Song-Kul is not just a destination; it's a journey back to a timeless world of ancestral
          customs and sky-kissed silence."
        </Text>
        <Text style={styles.blockText}>
          Ride through the celestial mountains to reach this high-altitude lake of Song-Kul. This
          trek offers a rare glimpse into the authentic Kyrgyz nomadic lifestyle, far from the chaos
          of modern noise.
        </Text>

        <Text style={styles.blockTitle}>Highlights</Text>
        <View style={styles.highlightRow}>
          <View style={styles.highlightItem}>
            <Ionicons name="triangle" size={14} color={colors.warning} />
            <Text style={styles.highlightLabel}>STAY IN{`\n`}YURT</Text>
          </View>
          <View style={styles.highlightItem}>
            <Ionicons name="paw" size={14} color={colors.primary} />
            <Text style={styles.highlightLabel}>HORSE TREK</Text>
          </View>
          <View style={styles.highlightItem}>
            <Ionicons name="restaurant" size={14} color={colors.success} />
            <Text style={styles.highlightLabel}>NOMAD{`\n`}FOOD</Text>
          </View>
        </View>

        <Text style={styles.blockTitle}>What's Included</Text>
        <View style={styles.includedBox}>
          <View style={styles.includeRow}>
            <Ionicons name="checkmark-circle" size={14} color={colors.success} />
            <Text style={styles.includeText}>All meals (Breakfast, Lunch, Dinner)</Text>
          </View>
          <View style={styles.includeRow}>
            <Ionicons name="checkmark-circle" size={14} color={colors.success} />
            <Text style={styles.includeText}>Professional nomad guide & horses</Text>
          </View>
          <View style={styles.includeRow}>
            <Ionicons name="checkmark-circle" size={14} color={colors.success} />
            <Text style={styles.includeText}>Equipment (sleeping bags, tents)</Text>
          </View>
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.blockTitle}>Route Map</Text>
          <Text style={styles.link}>View Detail</Text>
        </View>
        <View style={styles.routeMapBox}>
          <Ionicons name="map-outline" size={26} color={colors.tabInactive} />
          <Text style={styles.routeMapTitle}>Route map placeholder</Text>
          <Text style={styles.routeMapSub}>Поле оставлено пустым под живую карту</Text>
          <Pressable style={styles.routeMapBtn} onPress={openNavigation}>
            <Text style={styles.routeMapBtnText}>Open in Navigation</Text>
          </Pressable>
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.blockTitle}>Reviews</Text>
          <Text style={styles.link}>See All</Text>
        </View>
        <View style={styles.reviewCard}>
          <Text style={styles.reviewName}>Marcus Cherr</Text>
          <Text style={styles.reviewRole}>TRAVELER</Text>
          <Text style={styles.reviewText}>
            The yurt camp was very cozy and the guide was excellent. Best part is the silence and
            hospitality around Song-Kul.
          </Text>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalPrice}>$299</Text>
        </View>
        <Pressable style={styles.bookBtn}>
          <Text style={styles.bookText}>Book Now  →</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: 120,
  },
  heroWrap: {
    marginBottom: spacing.md,
  },
  hero: {
    height: 260,
    justifyContent: 'space-between',
  },
  heroImage: {
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: colors.overlayDarkStart,
    padding: spacing.md,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  heroHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroActions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  shareWrap: {
    position: 'relative',
    alignItems: 'flex-end',
    width: 34,
    zIndex: 2,
  },
  shareHeadBtnActive: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  headBtn: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.whiteAlpha90,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareMenu: {
    position: 'absolute',
    right: 0,
    top: 0,
    flexDirection: 'column',
    gap: 0,
    backgroundColor: colors.whiteAlpha90,
    width: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.border,
    borderTopLeftRadius: 17,
    borderTopRightRadius: 17,
    paddingHorizontal: 0,
    paddingVertical: 2,
    alignItems: 'center',
    overflow: 'hidden',
  },
  shareItem: {
    width: 34,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareBackdrop: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  summaryCard: {
    marginHorizontal: spacing.md,
    marginTop: -58,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  summaryMain: {
    flex: 1,
  },
  summaryTitle: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 30,
  },
  ratingPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xxs,
    borderRadius: radius.pill,
  },
  ratingText: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 11,
  },
  metaRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  metaText: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: fonts.semibold,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    marginHorizontal: 2,
  },
  blockTitle: {
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 18,
  },
  blockText: {
    marginHorizontal: spacing.md,
    marginTop: spacing.xs,
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 18,
  },
  highlightRow: {
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  highlightItem: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    gap: spacing.xxs,
  },
  highlightLabel: {
    textAlign: 'center',
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 9,
    lineHeight: 12,
  },
  includedBox: {
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  includeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  includeText: {
    color: colors.text,
    fontFamily: fonts.medium,
    fontSize: 11,
  },
  sectionRow: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  link: {
    color: colors.primary,
    fontFamily: fonts.bold,
    fontSize: 10,
  },
  routeMapBox: {
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    height: 120,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xxs,
  },
  routeMapTitle: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 12,
  },
  routeMapSub: {
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 10,
  },
  routeMapBtn: {
    marginTop: spacing.xxs,
    backgroundColor: colors.dark,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  routeMapBtnText: {
    color: colors.white,
    fontFamily: fonts.semibold,
    fontSize: 10,
  },
  reviewCard: {
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  reviewName: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 11,
  },
  reviewRole: {
    color: colors.textMuted,
    fontFamily: fonts.semibold,
    fontSize: 9,
    marginTop: 2,
  },
  reviewText: {
    marginTop: spacing.xs,
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 15,
  },
  bottomSpacer: {
    height: spacing.md,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: {
    color: colors.textMuted,
    fontFamily: fonts.semibold,
    fontSize: 10,
  },
  totalPrice: {
    color: colors.text,
    fontFamily: fonts.extrabold,
    fontSize: 28,
    marginTop: 2,
  },
  bookBtn: {
    minWidth: 150,
    minHeight: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.dark,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  bookText: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: 13,
  },
});
