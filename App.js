import { AppProvider } from './src/providers/AppProvider';
import { RootNavigator } from './src/navigation/RootNavigator';
import { enableScreens } from 'react-native-screens';

enableScreens(false);

export default function App() {
  return (
    <AppProvider>
      <RootNavigator />
    </AppProvider>
  );
}
