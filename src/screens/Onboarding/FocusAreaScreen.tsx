import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ButtonGradient } from '../../components/ButtonGradient';
import { Theme } from '../../theme/colors';

type FocusAreaScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

interface FocusArea {
  id: string;
  title: string;
  emoji: string;
  description: string;
}

const focusAreas: FocusArea[] = [
  { id: 'health', title: 'Health & Wellness', emoji: '💚', description: 'Nutrition, sleep, hydration' },
  { id: 'productivity', title: 'Productivity', emoji: '🎯', description: 'Focus, planning, organization' },
  { id: 'mindfulness', title: 'Mindset & Peace', emoji: '🧘', description: 'Meditation, gratitude, calm' },
  { id: 'fitness', title: 'Fitness', emoji: '💪', description: 'Exercise, strength, movement' },
];

export const FocusAreaScreen: React.FC<FocusAreaScreenProps> = ({ navigation, theme }) => {
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>
            Choose Your Focus Area
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            What would you like to improve?
          </Text>
        </View>

        <View style={styles.areasContainer}>
          {focusAreas.map((area) => (
            <TouchableOpacity
              key={area.id}
              style={[
                styles.areaCard,
                {
                  backgroundColor: theme.card,
                  borderColor: selectedArea === area.id ? theme.primary : theme.border,
                  borderWidth: selectedArea === area.id ? 2 : 1,
                },
              ]}
              onPress={() => setSelectedArea(area.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.areaEmoji}>{area.emoji}</Text>
              <Text style={[styles.areaTitle, { color: theme.text }]}>
                {area.title}
              </Text>
              <Text style={[styles.areaDescription, { color: theme.textSecondary }]}>
                {area.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <ButtonGradient
            title="Continue"
            onPress={() => navigation.navigate('ThemeSelection')}
            disabled={!selectedArea}
          />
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
  areasContainer: {
    flex: 1,
    marginBottom: 24,
  },
  areaCard: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  areaEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  areaTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 6,
  },
  areaDescription: {
    fontSize: 14,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },
});
