import React from 'react';
import { StyleSheet, Platform, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { HomeScreen } from '../features/home/screens/HomeScreen';
import { ExploreScreen } from '../features/explore/screens/ExploreScreen';
import { MapScreen } from '../features/map/screens/MapScreen';
import { AiChatScreen } from '../features/chat/screens/AiChatScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { colors, fonts, radius, spacing } from '../shared/theme/theme';

const Tab = createBottomTabNavigator();

const tabIcons = {
  Home: { active: 'home', inactive: 'home-outline' },
  Explore: { active: 'compass', inactive: 'compass-outline' },
  Map: { active: 'map', inactive: 'map-outline' },
  'AI Chat': { active: 'chatbubbles', inactive: 'chatbubbles-outline' },
  Profile: { active: 'person', inactive: 'person-outline' },
};

export function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused, color }) => {
          const iconName = focused ? tabIcons[route.name].active : tabIcons[route.name].inactive;
          return <Ionicons name={iconName} size={20} color={color} />;
        },
        tabBarBackground: () => (
          <View style={styles.glassBackground}>
            <View style={styles.glassBorder} />
          </View>
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="AI Chat" component={AiChatScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: Platform.OS === 'ios' ? spacing.xl : spacing.md,
    height: 64,
    borderRadius: radius.lg,
    backgroundColor: 'transparent',
    borderTopWidth: 0,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xs,
  },
  tabLabel: {
    fontFamily: fonts.semibold,
    fontSize: 10,
    marginBottom: spacing.xxs,
  },
  glassBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.glassOverlay,
  },
  glassBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  }
});
