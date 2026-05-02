import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

export function MapScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.search}>
        <Ionicons name="search" size={15} color={colors.textMuted} />
        <Text style={styles.searchText}>Search destinations...</Text>
      </View>

      <View style={styles.mapArea}>
        <View style={styles.pin}>
          <Ionicons name="navigate" size={15} color={colors.primary} />
        </View>
      </View>

      <View style={styles.bottomCard}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=400&q=80' }}
          style={styles.bottomImage}
        />
        <View style={styles.bottomBody}>
          <Text style={styles.cardTitle}>Issyk-Kul Lake Adventure</Text>
          <Text style={styles.cardMeta}>4.8 · Culture · Tour AI</Text>
          <View style={styles.cardRow}>
            <Text style={styles.price}>$199</Text>
            <Pressable style={styles.viewBtn}>
              <Text style={styles.viewText}>View details</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F0F2F5',
    padding: spacing.md,
    gap: spacing.md,
  },
  search: {
    minHeight: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
  },
  searchText: {
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 12,
  },
  mapArea: {
    flex: 1,
    borderRadius: radius.md,
    backgroundColor: '#E5E8ED',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  pin: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#CCEFFF',
  },
  bottomCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
    flexDirection: 'row',
    gap: 10,
  },
  bottomImage: {
    width: 62,
    height: 62,
    borderRadius: 10,
  },
  bottomBody: {
    flex: 1,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 13,
    fontFamily: fonts.bold,
  },
  cardMeta: {
    color: colors.textMuted,
    fontSize: 10,
    fontFamily: fonts.medium,
    marginTop: 2,
  },
  cardRow: {
    marginTop: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    color: colors.primary,
    fontFamily: fonts.bold,
  },
  viewBtn: {
    backgroundColor: colors.dark,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  viewText: {
    color: '#fff',
    fontFamily: fonts.semibold,
    fontSize: 10,
  },
});
