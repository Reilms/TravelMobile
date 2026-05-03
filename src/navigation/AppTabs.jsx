import React from 'react';
import { StyleSheet, Platform, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';

import { HomeScreen } from '../features/home/screens/HomeScreen';
import { ExploreScreen } from '../features/explore/screens/ExploreScreen';
import { MapScreen } from '../features/map/screens/MapScreen';
import { AiChatScreen } from '../features/chat/screens/AiChatScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { colors, fonts } from '../shared/theme/theme';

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
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarIconStyle: { width: '100%', height: '100%' },
        
        tabBarIcon: ({ focused, color }) => {
          const iconName = focused 
            ? tabIcons[route.name].active 
            : tabIcons[route.name].inactive;

          return (
            <View style={styles.iconContainer}>
              {focused && (
                <View style={styles.liquidCircle}>
                  <BlurView intensity={30} tint="light" style={StyleSheet.absoluteFill} />
                </View>
              )}
              <Ionicons name={iconName} size={24} color={color} />
              <Text style={[styles.tabLabel, { color }]}>
                {route.name}
              </Text>
            </View>
          );
        },

        tabBarBackground: () => (
          <View style={styles.glassBackground}>
            <BlurView intensity={100} tint="light" style={StyleSheet.absoluteFill} />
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
    marginHorizontal: 10,
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: Platform.OS === 'ios' ? 30 : 20,
    height: 64,
    borderRadius: 35,
    backgroundColor: 'transparent',
    borderTopWidth: 0,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 2,
    fontWeight: '600',
  },
  glassBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 35,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  glassBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 35,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  iconContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginTop: 14,
  },
  liquidCircle: {
    position: 'absolute',
    width: 60,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    overflow: 'hidden',

    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  }
});