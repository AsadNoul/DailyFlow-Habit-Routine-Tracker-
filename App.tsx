import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { LightTheme, DarkTheme } from './src/theme/colors';
import { getTheme, hasCompletedOnboarding } from './src/utils/storage';

export default function App() {
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light');
  const [initialRoute, setInitialRoute] = useState<'Welcome' | 'Home'>('Welcome');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    loadAppSettings();
  }, []);

  const loadAppSettings = async () => {
    try {
      // Load theme preference
      const savedTheme = await getTheme();
      setThemeMode(savedTheme);

      // Check if onboarding is completed
      const onboardingComplete = await hasCompletedOnboarding();
      setInitialRoute(onboardingComplete ? 'Home' : 'Welcome');
    } catch (error) {
      console.error('Error loading app settings:', error);
    } finally {
      setIsReady(true);
    }
  };

  const theme = themeMode === 'light' ? LightTheme : DarkTheme;

  if (!isReady) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
      <NavigationContainer>
        <AppNavigator
          theme={theme}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
          initialRoute={initialRoute}
        />
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
