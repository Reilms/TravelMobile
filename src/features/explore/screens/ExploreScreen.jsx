import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

const topDestination = [
  {
    id: 'karakol',
    title: 'Karakol Valley',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    rating: '4.9',
  },
  {
    id: 'arslanbob',
    title: 'Arslanbob Walnut Forest',
    image:
      'https://images.unsplash.com/photo-1532009324734-20a7a5813719?auto=format&fit=crop&w=1200&q=80',
    rating: '4.7',
  },
];

export function ExploreScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.head}>
          <View>
            <Text style={styles.title}>Explore</Text>
            <Text style={styles.subtitle}>Discover the heart of Central Asia</Text>
          </View>
          <Image source={{ uri: 'https://i.pravatar.cc/80?img=25' }} style={styles.avatar} />
        </View>

        <View style={styles.search}>
          <Ionicons name="search" size={15} color={colors.textMuted} />
          <Text style={styles.searchText}>Search regions, lakes, or treks...</Text>
        </View>

        <View style={styles.filters}>
          {['All Regions', 'Issyk-Kul', 'Naryn', 'Osh'].map((item, index) => (
            <Pressable key={item} style={[styles.filter, index === 0 && styles.filterActive]}>
              <Text style={[styles.filterText, index === 0 && styles.filterTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.editorCard} onPress={() => navigation.navigate('TourDetails')}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?auto=format&fit=crop&w=1200&q=80',
            }}
            style={styles.editorImage}
          />
          <Text style={styles.editorTitle}>Tian Shan Range</Text>
          <Text style={styles.editorText}>Experience the legendary Celestial Mountains.</Text>
        </Pressable>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Top Destinations</Text>
          <Text style={styles.link}>Grid View</Text>
        </View>

        {topDestination.map((item) => (
          <Pressable key={item.id} style={styles.card} onPress={() => navigation.navigate('TourDetails')}>
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <View style={styles.cardTop}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.rating}>? {item.rating}</Text>
              </View>
              <Text style={styles.cardCaption}>Gateway to high peaks and valley views.</Text>
              <Text style={styles.explore}>Explore ></Text>
            </View>
          </Pressable>
        ))}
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
    paddingBottom: 90,
    gap: spacing.md,
  },
  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontFamily: fonts.extrabold,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
  },
  search: {
    minHeight: 44,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  searchText: {
    color: colors.textMuted,
    fontSize: 12,
    fontFamily: fonts.medium,
  },
  filters: {
    flexDirection: 'row',
    gap: 6,
  },
  filter: {
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 7,
    backgroundColor: colors.cardSoft,
  },
  filterActive: {
    backgroundColor: colors.dark,
  },
  filterText: {
    color: colors.textMuted,
    fontSize: 10,
    fontFamily: fonts.semibold,
  },
  filterTextActive: {
    color: '#fff',
  },
  editorCard: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  editorImage: {
    width: '100%',
    height: 150,
  },
  editorTitle: {
    marginHorizontal: 12,
    marginTop: 10,
    color: colors.text,
    fontSize: 28,
    lineHeight: 30,
    fontFamily: fonts.extrabold,
  },
  editorText: {
    marginHorizontal: 12,
    marginBottom: 12,
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: fonts.bold,
    color: colors.text,
    fontSize: 17,
  },
  link: {
    color: colors.primary,
    fontSize: 10,
    fontFamily: fonts.bold,
  },
  card: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 120,
  },
  cardBody: {
    padding: 12,
    gap: 6,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 15,
  },
  rating: {
    color: '#C68600',
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  cardCaption: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  explore: {
    color: colors.primary,
    fontSize: 12,
    fontFamily: fonts.bold,
  },
});
