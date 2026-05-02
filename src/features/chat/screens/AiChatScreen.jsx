import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

export function AiChatScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.head}>
        <View>
          <Text style={styles.title}>Travel Assistant</Text>
          <Text style={styles.online}>AI Powered</Text>
        </View>
        <Image source={{ uri: 'https://i.pravatar.cc/80?img=12' }} style={styles.avatar} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.message, styles.assistant]}>
          <Text style={styles.messageText}>Salam! Ready to plan your Kyrgyz travel companion today?</Text>
        </View>
        <View style={[styles.message, styles.user]}>
          <Text style={styles.messageText}>I want to see the best lakes in Kyrgyzstan.</Text>
        </View>
        <View style={[styles.message, styles.assistant]}>
          <Text style={styles.messageText}>Great choice! Song-Kul is famous. Here are tour cards:</Text>
        </View>

        <View style={styles.suggestionCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?auto=format&fit=crop&w=500&q=80' }}
            style={styles.suggestionImage}
          />
          <View style={styles.suggestionBody}>
            <Text style={styles.suggestionTitle}>Ala-Kul Lake</Text>
            <Text style={styles.suggestionMeta}>High altitude turquoise lake trek</Text>
            <Text style={styles.suggestionLink}>Add to trip</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.inputWrap}>
        <Ionicons name="attach" size={16} color={colors.textMuted} />
        <TextInput
          placeholder="Ask about routes, yurts, or gear..."
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
        <Pressable style={styles.send}>
          <Ionicons name="arrow-up" size={15} color="#fff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
  },
  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  title: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 18,
  },
  online: {
    color: colors.success,
    fontFamily: fonts.semibold,
    fontSize: 11,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
  },
  content: {
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    paddingBottom: 20,
  },
  message: {
    maxWidth: '86%',
    borderRadius: 14,
    padding: 10,
  },
  assistant: {
    backgroundColor: '#EAF7EF',
    alignSelf: 'flex-start',
  },
  user: {
    backgroundColor: '#EAF3FF',
    alignSelf: 'flex-end',
  },
  messageText: {
    color: colors.text,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 18,
  },
  suggestionCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 8,
    flexDirection: 'row',
    gap: 10,
    maxWidth: '94%',
  },
  suggestionImage: {
    width: 85,
    height: 64,
    borderRadius: 10,
  },
  suggestionBody: {
    flex: 1,
    justifyContent: 'space-between',
  },
  suggestionTitle: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 13,
  },
  suggestionMeta: {
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 10,
  },
  suggestionLink: {
    color: colors.primary,
    fontFamily: fonts.bold,
    fontSize: 11,
  },
  inputWrap: {
    minHeight: 46,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.medium,
    fontSize: 12,
  },
  send: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
