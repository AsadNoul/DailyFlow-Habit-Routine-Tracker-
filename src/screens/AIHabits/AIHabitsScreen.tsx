import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Theme } from '../../theme/colors';
import { InputField } from '../../components/InputField';
import { ButtonGradient } from '../../components/ButtonGradient';
import { generateHabits, HabitSuggestion } from '../../services/ai';
import { saveHabit, Habit } from '../../utils/storage';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../../theme/colors';

type AIHabitsScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

export const AIHabitsScreen: React.FC<AIHabitsScreenProps> = ({ navigation, theme }) => {
  const [goal, setGoal] = useState('');
  const [suggestions, setSuggestions] = useState<HabitSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showPremiumPrompt, setShowPremiumPrompt] = useState(false);

  const handleGenerateHabits = async () => {
    if (!goal.trim()) {
      return;
    }

    setLoading(true);
    try {
      const habits = await generateHabits(goal);
      setSuggestions(habits);
      setShowPremiumPrompt(true);
    } catch (error) {
      console.error('Error generating habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddHabit = async (suggestion: HabitSuggestion) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: suggestion.name,
      emoji: suggestion.emoji,
      frequency: 'daily',
      completedDates: [],
      createdAt: new Date().toISOString(),
      streak: 0,
    };

    await saveHabit(newHabit);
    navigation.navigate('Success');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <LinearGradient colors={gradients.primary} style={styles.header}>
          <Text style={styles.headerEmoji}>✨</Text>
          <Text style={styles.headerTitle}>AI Habit Suggestions</Text>
          <Text style={styles.headerSubtitle}>
            Tell us your goals and we'll suggest personalized habits
          </Text>
        </LinearGradient>

        <View style={styles.content}>
          <InputField
            label="What would you like to improve?"
            placeholder="e.g., I want to improve my focus and health"
            value={goal}
            onChangeText={setGoal}
            theme={theme}
            multiline
            numberOfLines={4}
            style={{ height: 100, textAlignVertical: 'top' }}
          />

          <ButtonGradient
            title={loading ? 'Generating...' : 'Generate Habits'}
            onPress={handleGenerateHabits}
            disabled={loading || !goal.trim()}
          />

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.primary} />
              <Text style={[styles.loadingText, { color: theme.textSecondary }]}>
                Our AI is crafting personalized habits for you...
              </Text>
            </View>
          )}

          {suggestions.length > 0 && (
            <View style={styles.suggestionsContainer}>
              <Text style={[styles.suggestionsTitle, { color: theme.text }]}>
                Suggested Habits
              </Text>

              {suggestions.map((suggestion, index) => (
                <View
                  key={index}
                  style={[styles.suggestionCard, { backgroundColor: theme.card }]}
                >
                  <View style={styles.suggestionLeft}>
                    <Text style={styles.suggestionEmoji}>{suggestion.emoji}</Text>
                    <View style={styles.suggestionText}>
                      <Text style={[styles.suggestionName, { color: theme.text }]}>
                        {suggestion.name}
                      </Text>
                      <Text style={[styles.suggestionDescription, { color: theme.textSecondary }]}>
                        {suggestion.description}
                      </Text>
                      <View style={[styles.categoryBadge, { backgroundColor: theme.primary + '20' }]}>
                        <Text style={[styles.categoryText, { color: theme.primary }]}>
                          {suggestion.category}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={[styles.addButton, { backgroundColor: theme.primary }]}
                    onPress={() => handleAddHabit(suggestion)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.addButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {showPremiumPrompt && (
            <View style={[styles.premiumCard, { backgroundColor: theme.card }]}>
              <Text style={styles.premiumEmoji}>💎</Text>
              <Text style={[styles.premiumTitle, { color: theme.text }]}>
                Want More AI Features?
              </Text>
              <Text style={[styles.premiumDescription, { color: theme.textSecondary }]}>
                Upgrade to Premium for unlimited AI suggestions, personalized insights, and more!
              </Text>
              <TouchableOpacity
                style={styles.premiumButton}
                onPress={() => navigation.navigate('Premium')}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={gradients.primary}
                  style={styles.premiumGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.premiumButtonText}>Upgrade to Premium</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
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
    padding: 24,
    paddingTop: 40,
    alignItems: 'center',
    marginBottom: 24,
  },
  headerEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  content: {
    paddingHorizontal: 24,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 15,
    textAlign: 'center',
  },
  suggestionsContainer: {
    marginTop: 32,
  },
  suggestionsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  suggestionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  suggestionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  suggestionEmoji: {
    fontSize: 36,
    marginRight: 12,
  },
  suggestionText: {
    flex: 1,
  },
  suggestionName: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 4,
  },
  suggestionDescription: {
    fontSize: 14,
    marginBottom: 8,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '300',
  },
  premiumCard: {
    marginTop: 32,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  premiumEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  premiumTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  premiumDescription: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 20,
  },
  premiumButton: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  premiumGradient: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  premiumButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
