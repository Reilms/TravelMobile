import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LinearGradient } from 'expo-linear-gradient';

import { Ionicons } from '@expo/vector-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';


import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

const topDestination = [
  {
    id: 'karakol',
    title: 'Karakol Valley',
    likers: [
      'https://img01.rl0.ru/afisha/e750x-i/daily.afisha.ru/uploads/images/b/29/b290b5250ea1ab2d592b14aad6dc9f77.png',
      'https://img09.rl0.ru/afisha/e750x-i/daily.afisha.ru/uploads/images/9/24/924586f9d3b9184fbd8302dfba67930c.png',
      'https://news.store.rambler.ru/img/e692cbfdc39555dd17b7aed309535ae4?img-format=auto&img-1-resize=height:400,fit:max&img-2-filter=sharpen',
      'https://news.store.rambler.ru/img/e692cbfdc39555dd17b7aed309535ae4?img-format=auto&img-1-resize=height:400,fit:max&img-2-filter=sharpen',
      'https://news.store.rambler.ru/img/e692cbfdc39555dd17b7aed309535ae4?img-format=auto&img-1-resize=height:400,fit:max&img-2-filter=sharpen',
      'https://news.store.rambler.ru/img/e692cbfdc39555dd17b7aed309535ae4?img-format=auto&img-1-resize=height:400,fit:max&img-2-filter=sharpen',
    ],
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    rating: '4.5',
  },
  {
    id: 'arslanbob',
    title: 'Arslanbob Walnut Forest',
    likers: [
      'https://top10a.ru/wp-content/uploads/2019/07/10-5.jpg',
      'https://www.rollingstone.com/wp-content/uploads/2022/04/R1363_MrBeast_1feature.jpg?w=800&h=800&crop=1',
      'https://www.klerk.ru/ugc/blogPost/502547/10.png',
      'https://news.store.rambler.ru/img/e692cbfdc39555dd17b7aed309535ae4?img-format=auto&img-1-resize=height:400,fit:max&img-2-filter=sharpen',
      'https://news.store.rambler.ru/img/e692cbfdc39555dd17b7aed309535ae4?img-format=auto&img-1-resize=height:400,fit:max&img-2-filter=sharpen',
      'https://news.store.rambler.ru/img/e692cbfdc39555dd17b7aed309535ae4?img-format=auto&img-1-resize=height:400,fit:max&img-2-filter=sharpen',
      'https://news.store.rambler.ru/img/e692cbfdc39555dd17b7aed309535ae4?img-format=auto&img-1-resize=height:400,fit:max&img-2-filter=sharpen',
    ],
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
          <View style={styles.editorsChoise}>

            <Image
              source={{
                uri: 'https://traveltheory.com/wp-content/uploads/2022/02/pexels-alex-azabache-3879070-2-scaled.jpg',
              }}
              style={styles.editorImage}
            />

            <LinearGradient
              colors={['transparent', colors.overlayDarkEnd]}
              style={styles.gradient}
            />
            <View style={{ padding: 12, gap: 8, marginBottom: 16 }}>
              <Text style={styles.editorsChoiseTitle}>Editor's Choise</Text>
              <Text style={styles.editorsChoiseText}>Tian Shan Range</Text>
              <Text style={{ color: colors.white, width: 240 }}>Experience the legendary "Celestial Mountains" and their hidden valleys.</Text>
              <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <FontAwesome5 name="hiking" size={14} color={colors.white} />
                  <Text style={{ color: colors.white, fontSize: 12, marginTop: 4 }}>120+ Trails</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <MaterialCommunityIcons name="weather-partly-cloudy" size={14} color={colors.white} />
                  <Text style={{ color: colors.white, fontSize: 12, marginTop: 4 }}>Best in Summer</Text>
                </View>
              </View>
            </View>

          </View>
        </Pressable>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Top Destinations</Text>
          <Text style={styles.link}>Grid View</Text>
        </View>

        {topDestination.map((item) => (
          <Pressable key={item.id} style={styles.card} onPress={() => navigation.navigate('TourDetails')}>
            <View>
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <View style={styles.bookmark}>
                <Ionicons name="bookmark-outline" size={24} color={colors.text} />
              </View>
            </View>
            <View style={styles.cardBody}>
              <View style={styles.cardTop}>
                <Text style={styles.cardTitle}>{item.title}</Text>

                <Text style={styles.rating}>
                  <Ionicons name="star" size={12} color={colors.rating} /> 
                  {item.rating}
                </Text>
              </View>
              <Text style={styles.cardCaption}>Gateway to high peaks and valley views.</Text>

              <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 4, marginTop: 8 }}>
                
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  {item.likers.slice(0, 3).map((img, index) => (
                    <Image
                      key={index}
                      source={{ uri: img }}
                      style={{
                        width: 32, 
                        height: 32,
                        borderRadius: 16,
                        borderWidth: 2,
                        borderColor: colors.white,
                        marginLeft: index === 0 ? 0 : -12, 
                        zIndex: item.likers.length - index, 
                      }}
                    />
                  ))}
                  
                  {item.likers.length > 3 && (
                    <View style={{
                      width: 32,
                      height: 32,
                      borderRadius: 16,
                      backgroundColor: colors.border,
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginLeft: -12,
                      borderWidth: 2,
                      borderColor: colors.white,
                      zIndex: 0,
                    }}>
                      <Text style={{ fontSize: 10, fontWeight: 'bold', color: colors.text }}>
                        +{ (item.likers.length - 3) + (item.extra || 0) }
                      </Text>
                    </View>
                  )}
                </View>

                <View style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6 }}>
                  <Text style={[styles.explore, { lineHeight: 14 }]}>
                    Explore
                  </Text>
                  <FontAwesome6 name="arrow-right" size={12} color={colors.primary} />
                </View>
              </View>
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
    color: colors.white,
  },
  editorCard: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  editorImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: '100%',
    height: 350,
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
  cardImage: {
    width: '100%',
    height: 200,
  },
  rating: {
    color: colors.rating,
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
  bookmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.whiteAlpha90,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editorsChoise: {
    position: 'relative', 
    width: '100%', 
    height: 350,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  editorsChoiseText: {
    color: colors.white, 
    fontSize: 32, 
    fontWeight: 'bold'
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '70%',
  },
  editorsChoiseTitle: {
    backgroundColor: colors.primary,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.sm,
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  }
});
