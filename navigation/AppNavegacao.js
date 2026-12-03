import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Routes } from './routes';
import SettingsDropdown from '../components/settingsDropdown';
import { colors } from '../theme';

const temaApp = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.background,
    text: colors.title,
    border: colors.border,
  },
};

export default function AppNavegacao({ onLogout }) {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={temaApp}>
        <StatusBar style="light" />
        <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
          <Routes />
          <SettingsDropdown onLogout={onLogout} />
        </SafeAreaView>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
