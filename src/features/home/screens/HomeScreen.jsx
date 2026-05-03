import { Ionicons } from '@expo/vector-icons';
import LottieView from 'lottie-react-native';
import { useEffect, useState } from 'react';
import { Image, ImageBackground, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';
import { useAuthStore } from '../../../store/authStore';

const heroImage = require('../../../../assets/home-hero-main.png');
const heroCityImage = require('../../../../assets/hero-city.jpg');
const heroMountainImage = require('../../../../assets/hero-mountain.png');
const horseRunAnimation = require('../../../../assets/horse-run.json');
const parkWalkAnimation = require('../../../../assets/animations/walk.json');
const foodAnimation = require('../../../../assets/animations/Food squeeze_With Burger and hot dog.json');
const heroImages = [heroImage, heroCityImage, heroMountainImage];

function ChipIcon({ chip }) {
  const isWeb = Platform.OS === 'web';

  if (chip === 'Horse Riding') {
    if (isWeb) return <Ionicons name="paw" size={14} color={colors.textMuted} />;
    return (
      <LottieView
        source={horseRunAnimation}
        autoPlay
        loop
        renderMode="AUTOMATIC"
        resizeMode="contain"
        style={styles.horseLottie}
      />
    );
  }

  if (chip === 'Park') {
    if (isWeb) return <Ionicons name="leaf-outline" size={14} color={colors.textMuted} />;
    return (
      <LottieView
        source={parkWalkAnimation}
        autoPlay
        loop
        renderMode="AUTOMATIC"
        resizeMode="contain"
        style={styles.horseLottie}
      />
    );
  }

  if (chip === 'Food & Drink') {
    if (isWeb) return <Ionicons name="fast-food-outline" size={14} color={colors.textMuted} />;
    return (
      <LottieView
        source={foodAnimation}
        autoPlay
        loop
        renderMode="AUTOMATIC"
        resizeMode="contain"
        style={styles.horseLottie}
      />
    );
  }

  return null;
}

const tours = [
  {
    id: 'ala-archa',
    title: 'Ala Archa Gorge',
    location: 'Chuy region',
    price: '$45',
    image:
      'https://res.klook.com/images/w_1200,h_630,c_fill,q_65/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/kncru95ihoe84vcnfnwi/Исследуйте%20красоту%20национального%20парка%20Ала%20Арча%20и%20экскурсию%20по%20городу.jpg',
  },
  {
    id: 'son-kul-1',
    title: 'Song-Kul Escape',
    location: 'Naryn',
    price: '$89',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'issyk-kul',
    title: 'Issyk-Kul Lake Adventure',
    location: 'Chuy region',
    price: '$199',
    image:
      'https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'son-kul-2',
    title: 'Song-Kul Escape',
    location: 'Naryn',
    price: '$89',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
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

const chips = ['Park', 'Horse Riding', 'Culture', 'Food & Drink',
];

export function HomeScreen({ navigation }) {
  const user = useAuthStore((state) => state.user);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <ImageBackground source={heroImages[heroIndex]} style={styles.hero} imageStyle={styles.heroImage}>
          <View style={styles.heroTop}>
            <Pressable style={styles.floatingIcon}>
              <Ionicons name="menu" size={18} color={colors.white} />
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
              <ChipIcon chip={chip} />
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
                <Ionicons name="star" size={10} color={colors.star} />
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
    marginHorizontal: -spacing.md,
  },
  heroImage: {
    borderRadius: 0,
    height: 350,
    top: -40,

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
    backgroundColor: colors.whiteAlpha35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.white,
  },
  heroBody: {
    gap: spacing.sm,
  },
  heroTitle: {
    color: colors.white,
    fontSize: 34,
    lineHeight: 38,
    fontFamily: fonts.extrabold,
    maxWidth: 280,
  },
  heroText: {
    color: colors.onDark,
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
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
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
    gap: spacing.sm,
    alignItems: 'center',
  },
  chip: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  chipText: {
    color: colors.text,
    fontSize: 11,
    fontFamily: fonts.semibold,
    flexShrink: 1,
  },
  horseLottie: {
    width: 22,
    height: 22,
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
    backgroundColor: colors.glassOverlay,
    borderRadius: radius.md,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  tourImage: {
    width: '100%',
    height: 96,
    borderRadius: radius.sm,
  },
  rateBadge: {
    position: 'absolute',
    left: spacing.md,
    top: 88,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rateText: {
    color: colors.text,
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  tourTitle: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: 15,
    fontFamily: fonts.bold,
  },
  tourMeta: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: fonts.medium,
    marginTop: spacing.xxs,
  },
  tourBottom: {
    marginTop: spacing.sm,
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
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  aiBanner: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.mintSoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    gap: spacing.sm,
  },
  aiIcon: {
    width: 20,
    height: 20,
    borderRadius: spacing.sm,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiText: {
    color: colors.teal,
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  aiUser: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: fonts.semibold,
  },
});



