import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

const imageUri =
  'https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?auto=format&fit=crop&w=1200&q=80';

export function TourDetailsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: imageUri }} style={styles.image} />
          <View style={styles.imageHead}>
            <Pressable style={styles.headBtn}>
              <Ionicons name="chevron-back" size={18} color={colors.text} />
            </Pressable>
            <View style={styles.headActions}>
              <Pressable style={styles.headBtn}>
                <Ionicons name="heart-outline" size={16} color={colors.text} />
              </Pressable>
              <Pressable style={styles.headBtn}>
                <Ionicons name="share-social-outline" size={16} color={colors.text} />
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Song-Kul Lake Horse Trek</Text>
          <Text style={styles.meta}>Naryn Region · 3 days · 4.9</Text>

          <Text style={styles.blockTitle}>Experience</Text>
          <Text style={styles.text}>
            Wake up to the whisper of mountain winds and the gentle neighing of nomadic horses.
            Song-Kul is more than a destination.
          </Text>

          <View style={styles.tags}>
            <View style={styles.tag}><Text style={styles.tagText}>Stay in Yurt</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>Horse Trek</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>Nomad Food</Text></View>
          </View>

          <Text style={styles.blockTitle}>What's Included</Text>
          <View style={styles.includeList}>
            <Text style={styles.includeItem}>• All meals (Breakfast, Lunch, Dinner)</Text>
            <Text style={styles.includeItem}>• Professional local guide & horses</Text>
            <Text style={styles.includeItem}>• Equipment (sleeping bag, tent)</Text>
          </View>

          <View style={styles.bottomRow}>
            <View>
              <Text style={styles.totalLabel}>Total Price</Text>
              <Text style={styles.totalPrice}>$299</Text>
            </View>
            <View style={styles.bookWrap}>
              <PrimaryButton title="Book Now" onPress={() => {}} />
            </View>
          </View>
        </View>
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
    paddingBottom: 100,
  },
  imageWrap: {
    height: 270,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageHead: {
    position: 'absolute',
    left: 12,
    right: 12,
    top: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headActions: {
    flexDirection: 'row',
    gap: 6,
  },
  headBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    marginTop: -18,
    marginHorizontal: spacing.md,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    lineHeight: 30,
    fontFamily: fonts.extrabold,
  },
  meta: {
    color: colors.textMuted,
    fontFamily: fonts.semibold,
    fontSize: 12,
  },
  blockTitle: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 15,
    marginTop: spacing.sm,
  },
  text: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
    fontFamily: fonts.medium,
  },
  tags: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: colors.cardSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tagText: {
    color: colors.text,
    fontFamily: fonts.semibold,
    fontSize: 11,
  },
  includeList: {
    backgroundColor: '#F8FBFE',
    borderRadius: radius.sm,
    padding: 10,
    gap: 6,
  },
  includeItem: {
    color: colors.text,
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  bottomRow: {
    marginTop: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: colors.textMuted,
    fontSize: 10,
    fontFamily: fonts.semibold,
  },
  totalPrice: {
    color: colors.text,
    fontSize: 28,
    fontFamily: fonts.extrabold,
  },
  bookWrap: {
    width: 150,
  },
});
