import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

const suggestions = [
  {
    id: 'ala-kul',
    title: 'Ala-Kul Lake',
    meta: 'High altitude turquoise lake reachable only by trek.',
    image:
      'https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'song-kul',
    title: 'Song-Kul Escape',
    meta: 'The heart of nomadic culture and alpine waters.',
    image:
      'https://images.unsplash.com/photo-1464822759844-d150baec93f5?auto=format&fit=crop&w=700&q=80',
  },
];

export function AiChatScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.head}>
        <Pressable style={styles.backBtn}>
          <Ionicons name="chevron-back" size={18} color={colors.text} />
        </Pressable>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>Travel Assistant</Text>
          <View style={styles.statusRow}>
            <View style={styles.statusDot} />
            <Text style={styles.online}>AI POWERED</Text>
          </View>
        </View>

        <Image source={{ uri: 'https://i.pravatar.cc/80?img=25' }} style={styles.avatar} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.messageBlock}>
          <View style={[styles.message, styles.assistant]}>
            <Text style={styles.messageText}>Salam! I'm your Kyrgyz travel companion. Ready to plan an epic mountain adventure today?</Text>
          </View>
          <Text style={styles.time}>09:41 AM</Text>
        </View>

        <View style={[styles.messageBlock, styles.rightBlock]}>
          <View style={[styles.message, styles.user]}>
            <Text style={styles.messageText}>I want to see the best lakes in Kyrgyzstan. Can you recommend some that aren't too crowded?</Text>
          </View>
          <Text style={[styles.time, styles.timeRight]}>09:42 AM</Text>
        </View>

        <View style={styles.messageBlock}>
          <View style={[styles.message, styles.assistant]}>
            <Text style={styles.messageText}>Great choice! While Issyk-Kul is famous, I recommend these hidden gems for a more serene experience:</Text>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestionsRow}>
          {suggestions.map((item) => (
            <View key={item.id} style={styles.suggestionCard}>
              <Image source={{ uri: item.image }} style={styles.suggestionImage} />
              <View style={styles.badgeWrap}>
                <Text style={styles.badgeText}>4,000m+</Text>
              </View>
              <View style={styles.suggestionBody}>
                <Text style={styles.suggestionTitle}>{item.title}</Text>
                <Text style={styles.suggestionMeta}>{item.meta}</Text>
                <Text style={styles.suggestionLink}>Add to Trip</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.messageBlock}>
          <View style={[styles.message, styles.assistant]}>
            <Text style={styles.messageText}>I can also map a 3-day route with yurt stays if you want.</Text>
          </View>
          <Text style={styles.time}>09:43 AM</Text>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <View style={styles.inputOuter}>
        <View style={styles.inputWrap}>
          <Ionicons name="attach" size={16} color={colors.textMuted} />
          <TextInput
            placeholder="Ask about routes, yurts, or gear..."
            placeholderTextColor={colors.textMuted}
            style={styles.input}
          />
          <Pressable style={styles.send}>
            <Ionicons name="arrow-up" size={15} color={colors.white} />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 18,
  },
  statusRow: {
    marginTop: spacing.xxs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.success,
  },
  online: {
    color: colors.textMuted,
    fontFamily: fonts.semibold,
    fontSize: 11,
    letterSpacing: 0.4,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.sm,
  },
  messageBlock: {
    maxWidth: '84%',
  },
  rightBlock: {
    alignSelf: 'flex-end',
  },
  message: {
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  assistant: {
    backgroundColor: colors.mintSoft,
    borderWidth: 1,
    borderColor: colors.border,
    alignSelf: 'flex-start',
  },
  user: {
    backgroundColor: colors.primarySoft,
    alignSelf: 'flex-end',
  },
  messageText: {
    color: colors.text,
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 22,
  },
  time: {
    marginTop: spacing.xxs,
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 10,
  },
  timeRight: {
    textAlign: 'right',
  },
  suggestionsRow: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  suggestionCard: {
    width: 190,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  suggestionImage: {
    width: '100%',
    height: 92,
  },
  badgeWrap: {
    position: 'absolute',
    right: spacing.xs,
    top: spacing.xs,
    backgroundColor: colors.overlayMedium,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontFamily: fonts.bold,
  },
  suggestionBody: {
    padding: spacing.sm,
    gap: spacing.xxs,
  },
  suggestionTitle: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 16,
  },
  suggestionMeta: {
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 16,
  },
  suggestionLink: {
    color: colors.primary,
    fontFamily: fonts.bold,
    fontSize: 12,
    marginTop: spacing.xxs,
  },
  inputOuter: {
    paddingHorizontal: spacing.md,
    paddingBottom: 86,
    backgroundColor: colors.background,
  },
  inputWrap: {
    minHeight: 52,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.medium,
    fontSize: 13,
  },
  send: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSpacer: {
    height: 90,
  },
});
