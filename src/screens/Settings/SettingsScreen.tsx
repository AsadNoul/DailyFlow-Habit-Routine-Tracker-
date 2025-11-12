import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Theme } from '../../theme/colors';
import { saveTheme, getTheme } from '../../utils/storage';

type SettingsScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
  themeMode: 'light' | 'dark';
  setThemeMode: (mode: 'light' | 'dark') => void;
};

interface SettingItem {
  id: string;
  title: string;
  icon: string;
  subtitle?: string;
  type: 'navigation' | 'toggle';
  screen?: string;
  badge?: string;
}

const settingsSections = [
  {
    title: 'Account',
    items: [
      {
        id: 'profile',
        title: 'Edit Profile',
        icon: '👤',
        subtitle: 'Name, email, preferences',
        type: 'navigation' as const,
        screen: 'Profile',
      },
      {
        id: 'premium',
        title: 'Upgrade to Premium',
        icon: '💎',
        subtitle: 'Unlock all features',
        type: 'navigation' as const,
        screen: 'Premium',
        badge: 'NEW',
      },
    ],
  },
  {
    title: 'Preferences',
    items: [
      {
        id: 'darkMode',
        title: 'Dark Mode',
        icon: '🌙',
        subtitle: 'Switch between light and dark theme',
        type: 'toggle' as const,
      },
      {
        id: 'notifications',
        title: 'Notifications',
        icon: '🔔',
        subtitle: 'Manage reminders and alerts',
        type: 'navigation' as const,
        screen: 'Home', // Placeholder
      },
    ],
  },
  {
    title: 'Data',
    items: [
      {
        id: 'backup',
        title: 'Backup & Sync',
        icon: '☁️',
        subtitle: 'Cloud backup and restore',
        type: 'navigation' as const,
        screen: 'Home', // We'll create this later
      },
    ],
  },
  {
    title: 'About',
    items: [
      {
        id: 'version',
        title: 'App Version',
        icon: 'ℹ️',
        subtitle: '1.0.0',
        type: 'navigation' as const,
      },
      {
        id: 'terms',
        title: 'Terms of Service',
        icon: '📄',
        type: 'navigation' as const,
      },
      {
        id: 'privacy',
        title: 'Privacy Policy',
        icon: '🔒',
        type: 'navigation' as const,
      },
    ],
  },
];

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  navigation,
  theme,
  themeMode,
  setThemeMode,
}) => {
  const [isDarkMode, setIsDarkMode] = useState(themeMode === 'dark');

  const handleToggleDarkMode = async (value: boolean) => {
    setIsDarkMode(value);
    const newTheme = value ? 'dark' : 'light';
    await saveTheme(newTheme);
    setThemeMode(newTheme);
  };

  const handleItemPress = (item: SettingItem) => {
    if (item.type === 'navigation' && item.screen) {
      navigation.navigate(item.screen);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
        </View>

        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
              {section.title}
            </Text>

            <View style={[styles.sectionContent, { backgroundColor: theme.card }]}>
              {section.items.map((item, itemIndex) => (
                <View key={item.id}>
                  <TouchableOpacity
                    style={styles.settingItem}
                    onPress={() => handleItemPress(item)}
                    activeOpacity={item.type === 'toggle' ? 1 : 0.7}
                    disabled={item.type === 'toggle'}
                  >
                    <View style={styles.settingLeft}>
                      <Text style={styles.settingIcon}>{item.icon}</Text>
                      <View style={styles.settingText}>
                        <View style={styles.settingTitleRow}>
                          <Text style={[styles.settingTitle, { color: theme.text }]}>
                            {item.title}
                          </Text>
                          {'badge' in item && item.badge && (
                            <View style={[styles.badge, { backgroundColor: theme.accent }]}>
                              <Text style={styles.badgeText}>{item.badge}</Text>
                            </View>
                          )}
                        </View>
                        {item.subtitle && (
                          <Text style={[styles.settingSubtitle, { color: theme.textSecondary }]}>
                            {item.subtitle}
                          </Text>
                        )}
                      </View>
                    </View>

                    {item.type === 'toggle' && item.id === 'darkMode' ? (
                      <Switch
                        value={isDarkMode}
                        onValueChange={handleToggleDarkMode}
                        trackColor={{ false: theme.border, true: theme.accent }}
                        thumbColor={isDarkMode ? '#FFFFFF' : '#F4F3F4'}
                      />
                    ) : (
                      <Text style={[styles.chevron, { color: theme.textSecondary }]}>›</Text>
                    )}
                  </TouchableOpacity>

                  {itemIndex < section.items.length - 1 && (
                    <View style={[styles.divider, { backgroundColor: theme.border }]} />
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.textSecondary }]}>
            Made with ❤️ for better habits
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  sectionContent: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  settingSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 8,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  chevron: {
    fontSize: 28,
    marginLeft: 8,
  },
  divider: {
    height: 1,
    marginLeft: 52,
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
  },
  footerText: {
    fontSize: 14,
  },
});
