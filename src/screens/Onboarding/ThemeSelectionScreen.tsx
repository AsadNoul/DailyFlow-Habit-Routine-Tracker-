import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ButtonGradient } from '../../components/ButtonGradient';
import { Theme } from '../../theme/colors';
import { saveTheme } from '../../utils/storage';

type ThemeSelectionScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
  setThemeMode: (mode: 'light' | 'dark') => void;
};

export const ThemeSelectionScreen: React.FC<ThemeSelectionScreenProps> = ({
  navigation,
  theme,
  setThemeMode,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<'light' | 'dark'>('light');

  const handleContinue = async () => {
    await saveTheme(selectedTheme);
    setThemeMode(selectedTheme);
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>
            Choose Your Theme
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Select your preferred appearance
          </Text>
        </View>

        <View style={styles.themesContainer}>
          <TouchableOpacity
            style={[
              styles.themeCard,
              {
                backgroundColor: '#FFFFFF',
                borderColor: selectedTheme === 'light' ? '#7B61FF' : '#E5E7EB',
                borderWidth: selectedTheme === 'light' ? 3 : 1,
              },
            ]}
            onPress={() => setSelectedTheme('light')}
            activeOpacity={0.7}
          >
            <View style={styles.themePreview}>
              <View style={styles.lightPreview}>
                <View style={[styles.previewBar, { backgroundColor: '#7B61FF' }]} />
                <View style={[styles.previewCard, { backgroundColor: '#F8F9FA' }]} />
                <View style={[styles.previewCard, { backgroundColor: '#F8F9FA' }]} />
              </View>
            </View>
            <Text style={[styles.themeTitle, { color: '#1A1A1A' }]}>☀️ Light Mode</Text>
            <Text style={[styles.themeDescription, { color: '#6B7280' }]}>
              Clean and bright
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.themeCard,
              {
                backgroundColor: '#1A1A1A',
                borderColor: selectedTheme === 'dark' ? '#7B61FF' : '#374151',
                borderWidth: selectedTheme === 'dark' ? 3 : 1,
              },
            ]}
            onPress={() => setSelectedTheme('dark')}
            activeOpacity={0.7}
          >
            <View style={styles.themePreview}>
              <View style={styles.darkPreview}>
                <View style={[styles.previewBar, { backgroundColor: '#7B61FF' }]} />
                <View style={[styles.previewCard, { backgroundColor: '#252525' }]} />
                <View style={[styles.previewCard, { backgroundColor: '#252525' }]} />
              </View>
            </View>
            <Text style={[styles.themeTitle, { color: '#FFFFFF' }]}>🌙 Dark Mode</Text>
            <Text style={[styles.themeDescription, { color: '#9CA3AF' }]}>
              Easy on the eyes
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonContainer}>
          <ButtonGradient
            title="Continue"
            onPress={handleContinue}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  header: {
    marginBottom: 32,
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  themesContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  themeCard: {
    padding: 24,
    borderRadius: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  themePreview: {
    width: '100%',
    height: 140,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  lightPreview: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  darkPreview: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    padding: 12,
  },
  previewBar: {
    height: 20,
    borderRadius: 10,
    marginBottom: 12,
  },
  previewCard: {
    height: 30,
    borderRadius: 8,
    marginBottom: 8,
  },
  themeTitle: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 6,
  },
  themeDescription: {
    fontSize: 14,
  },
  buttonContainer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },
});
