import { createStackNavigator } from '@react-navigation/stack';

import { TourDetailsScreen } from '../features/tour/screens/TourDetailsScreen';
import { colors } from '../shared/theme/theme';
import { AppTabs } from './AppTabs';

const Stack = createStackNavigator();

export function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="MainTabs" component={AppTabs} />
      <Stack.Screen name="TourDetails" component={TourDetailsScreen} />
    </Stack.Navigator>
  );
}
