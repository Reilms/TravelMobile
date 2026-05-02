import { Ionicons } from '@expo/vector-icons';
import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';
import { useAuthStore } from '../../../store/authStore';

const heroImage =
  'https://images.unsplash.com/photo-1464822759844-d150baec93f5?auto=format&fit=crop&w=1200&q=80';

const tours = [
  {
    id: 'ala-archa',
    title: 'Ala Archa Gorge',
    location: 'Chuy region',
    price: '$45',
    image:
      'https://images.unsplash.com/photo-1464822759844-d150baec93f5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'son-kul',
    title: 'Song-Kul Escape',
    location: 'Naryn',
    price: '$89',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
  },
];

const chips = ['Hiking', 'Horse Riding', 'Culture'];

export function HomeScreen({ navigation }) {
  const user = useAuthStore((state) => state.user);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <ImageBackground source={{ uri: heroImage }} style={styles.hero} imageStyle={styles.heroImage}>
          <View style={styles.heroTop}>
            <Pressable style={styles.floatingIcon}>
              <Ionicons name="menu" size={18} color="#fff" />
            </Pressable>
            <Image
              source={{ uri: 'https://i.pravatar.cc/80?img=25' }}
              style={styles.avatar}
            />
          </View>

          <View style={styles.heroBody}>
            <Text style={styles.heroTitle}>Kyrgyzstan - where mountains touch sky</Text>
            <Text style={styles.heroText}>Discover hidden nature, culture, and unforgettable adventures.</Text>
          </View>
        </ImageBackground>

        <View style={styles.searchRow}>
          <Ionicons name="search" size={16} color={colors.textMuted} />
          <Text style={styles.searchText}>Where do you want to go?</Text>
          <View style={styles.searchAction}>
            <Ionicons name="options" size={14} color={colors.text} />
          </View>
        </View>

        <View style={styles.chips}>
          {chips.map((chip) => (
            <Pressable key={chip} style={styles.chip}>
              <Text style={styles.chipText}>{chip}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionHead}>
          <View>
            <Text style={styles.sectionTitle}>Featured Tours</Text>
            <Text style={styles.sectionSub}>Popular destinations this week</Text>
          </View>
          <Pressable onPress={() => navigation.navigate('Explore')}>
            <Text style={styles.sectionLink}>See all</Text>
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardsRow}>
          {tours.map((tour) => (
            <Pressable
              key={tour.id}
              onPress={() => navigation.navigate('TourDetails', { tour })}
              style={styles.tourCard}
            >
              <Image source={{ uri: tour.image }} style={styles.tourImage} />
              <View style={styles.rateBadge}>
                <Ionicons name="star" size={10} color="#FDBA21" />
                <Text style={styles.rateText}>4.8</Text>
              </View>
              <Text style={styles.tourTitle}>{tour.title}</Text>
              <Text style={styles.tourMeta}>{tour.location}</Text>
              <View style={styles.tourBottom}>
                <Text style={styles.price}>{tour.price}</Text>
                <Text style={styles.viewBtn}>View Details</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.aiBanner}>
          <View style={styles.aiIcon}>
            <Ionicons name="sparkles" size={14} color={colors.primary} />
          </View>
          <Text style={styles.aiText}>Ask Travel AI</Text>
          <Text style={styles.aiUser}>{user?.name || 'Traveler'}</Text>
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
    padding: spacing.md,
    paddingBottom: 96,
    gap: spacing.md,
  },
  hero: {
    minHeight: 250,
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  heroImage: {
    borderRadius: radius.md,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  floatingIcon: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: '#FFF',
  },
  heroBody: {
    gap: 8,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 34,
    lineHeight: 38,
    fontFamily: fonts.extrabold,
    maxWidth: 280,
  },
  heroText: {
    color: '#E5EEF8',
    fontSize: 12,
    fontFamily: fonts.medium,
    maxWidth: 250,
  },
  searchRow: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    minHeight: 48,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchText: {
    color: colors.textMuted,
    fontFamily: fonts.medium,
    flex: 1,
    fontSize: 13,
  },
  searchAction: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.cardSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chips: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipText: {
    color: colors.text,
    fontSize: 11,
    fontFamily: fonts.semibold,
  },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontFamily: fonts.extrabold,
  },
  sectionSub: {
    color: colors.textMuted,
    fontSize: 12,
    fontFamily: fonts.medium,
  },
  sectionLink: {
    color: colors.primary,
    fontSize: 12,
    fontFamily: fonts.bold,
  },
  cardsRow: {
    gap: spacing.sm,
  },
  tourCard: {
    width: 188,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tourImage: {
    width: '100%',
    height: 96,
    borderRadius: 12,
  },
  rateBadge: {
    position: 'absolute',
    left: 14,
    top: 96,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF',
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  rateText: {
    color: colors.text,
    fontSize: 10,
    fontFamily: fonts.bold,
  },
  tourTitle: {
    marginTop: 14,
    color: colors.text,
    fontSize: 15,
    fontFamily: fonts.bold,
  },
  tourMeta: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: fonts.medium,
    marginTop: 2,
  },
  tourBottom: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    color: colors.primary,
    fontFamily: fonts.bold,
  },
  viewBtn: {
    color: colors.text,
    fontSize: 11,
    fontFamily: fonts.semibold,
    backgroundColor: colors.cardSoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  aiBanner: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DDF8F3',
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 8,
  },
  aiIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiText: {
    color: '#1A8F8A',
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  aiUser: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: fonts.semibold,
  },
});
