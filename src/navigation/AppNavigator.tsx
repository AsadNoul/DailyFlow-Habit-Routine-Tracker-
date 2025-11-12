import React from 'react';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { Theme } from '../theme/colors';

// Onboarding Screens
import { WelcomeScreen } from '../screens/Onboarding/WelcomeScreen';
import { FocusAreaScreen } from '../screens/Onboarding/FocusAreaScreen';
import { ThemeSelectionScreen } from '../screens/Onboarding/ThemeSelectionScreen';
import { LoginScreen } from '../screens/Onboarding/LoginScreen';

// Main Screens
import { HomeScreen } from '../screens/Home/HomeScreen';
import { AddHabitScreen } from '../screens/AddHabit/AddHabitScreen';
import { ReminderSetupScreen } from '../screens/Reminder/ReminderSetupScreen';
import { StatsScreen } from '../screens/Stats/StatsScreen';
import { PremiumScreen } from '../screens/Premium/PremiumScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { SettingsScreen } from '../screens/Settings/SettingsScreen';
import { AIHabitsScreen } from '../screens/AIHabits/AIHabitsScreen';
import { SuccessScreen } from '../screens/Success/SuccessScreen';

export type RootStackParamList = {
  // Onboarding
  Welcome: undefined;
  FocusArea: undefined;
  ThemeSelection: undefined;
  Login: undefined;

  // Main App
  Home: undefined;
  AddHabit: undefined;
  ReminderSetup: { habitId: string };
  Stats: undefined;
  Premium: undefined;
  Profile: undefined;
  Settings: undefined;
  AIHabits: undefined;
  Success: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

interface AppNavigatorProps {
  theme: Theme;
  themeMode: 'light' | 'dark';
  setThemeMode: (mode: 'light' | 'dark') => void;
  initialRoute: 'Welcome' | 'Home';
}

export const AppNavigator: React.FC<AppNavigatorProps> = ({
  theme,
  themeMode,
  setThemeMode,
  initialRoute,
}) => {
  const screenOptions = {
    headerShown: false,
    cardStyle: { backgroundColor: theme.background },
    cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
  };

  return (
    <Stack.Navigator initialRouteName={initialRoute} screenOptions={screenOptions}>
      {/* Onboarding Flow */}
      <Stack.Screen name="Welcome">
        {(props) => <WelcomeScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="FocusArea">
        {(props) => <FocusAreaScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="ThemeSelection">
        {(props) => (
          <ThemeSelectionScreen {...props} theme={theme} setThemeMode={setThemeMode} />
        )}
      </Stack.Screen>

      <Stack.Screen name="Login">
        {(props) => <LoginScreen {...props} theme={theme} />}
      </Stack.Screen>

      {/* Main App Flow */}
      <Stack.Screen name="Home">
        {(props) => <HomeScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="AddHabit">
        {(props) => <AddHabitScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="ReminderSetup">
        {(props) => <ReminderSetupScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="Stats">
        {(props) => <StatsScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="Premium">
        {(props) => <PremiumScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="Profile">
        {(props) => <ProfileScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="Settings">
        {(props) => (
          <SettingsScreen
            {...props}
            theme={theme}
            themeMode={themeMode}
            setThemeMode={setThemeMode}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="AIHabits">
        {(props) => <AIHabitsScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="Success">
        {(props) => <SuccessScreen {...props} theme={theme} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};
