import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Dimensions } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Theme } from '../../theme/colors';
import { getHabits, Habit } from '../../utils/storage';
import { getMotivationalQuote } from '../../services/ai';
import { LineChart } from 'react-native-chart-kit';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../../theme/colors';

type StatsScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

export const StatsScreen: React.FC<StatsScreenProps> = ({ navigation, theme }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [quote, setQuote] = useState('');

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const loadedHabits = await getHabits();
    setHabits(loadedHabits);
    setQuote(getMotivationalQuote());
  };

  const getTotalStreak = () => {
    return habits.reduce((sum, habit) => sum + (habit.streak || 0), 0);
  };

  const getTopHabits = () => {
    return [...habits]
      .sort((a, b) => (b.streak || 0) - (a.streak || 0))
      .slice(0, 3);
  };

  const getWeeklyData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const data = Array(7).fill(0);

    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

    habits.forEach((habit) => {
      habit.completedDates.forEach((dateStr) => {
        const date = new Date(dateStr);
        const monday = new Date(today);
        monday.setDate(today.getDate() + mondayOffset);
        monday.setHours(0, 0, 0, 0);

        if (date >= monday) {
          const dayIndex = Math.floor((date.getTime() - monday.getTime()) / (1000 * 60 * 60 * 24));
          if (dayIndex >= 0 && dayIndex < 7) {
            data[dayIndex]++;
          }
        }
      });
    });

    return { labels: days, data };
  };

  const weeklyData = getWeeklyData();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <LinearGradient colors={gradients.primary} style={styles.header}>
          <Text style={styles.headerTitle}>Your Progress 📊</Text>
        </LinearGradient>

        {/* Total Streak */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Total Streak</Text>
          <View style={styles.streakContainer}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <Text style={[styles.streakNumber, { color: theme.primary }]}>
              {getTotalStreak()}
            </Text>
            <Text style={[styles.streakLabel, { color: theme.textSecondary }]}>days</Text>
          </View>
        </View>

        {/* Weekly Chart */}
        {habits.length > 0 && (
          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>
              This Week's Activity
            </Text>
            <View style={styles.chartContainer}>
              <LineChart
                data={{
                  labels: weeklyData.labels,
                  datasets: [
                    {
                      data: weeklyData.data.length > 0 ? weeklyData.data : [0],
                    },
                  ],
                }}
                width={Dimensions.get('window').width - 80}
                height={200}
                chartConfig={{
                  backgroundColor: theme.card,
                  backgroundGradientFrom: theme.card,
                  backgroundGradientTo: theme.card,
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(123, 97, 255, ${opacity})`,
                  labelColor: (opacity = 1) =>
                    theme.text === '#FFFFFF'
                      ? `rgba(255, 255, 255, ${opacity})`
                      : `rgba(0, 0, 0, ${opacity})`,
                  style: {
                    borderRadius: 16,
                  },
                  propsForDots: {
                    r: '6',
                    strokeWidth: '2',
                    stroke: theme.primary,
                  },
                }}
                bezier
                style={styles.chart}
              />
            </View>
          </View>
        )}

        {/* Top 3 Habits */}
        {habits.length > 0 && (
          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Top Habits 🏆</Text>
            {getTopHabits().map((habit, index) => (
              <View
                key={habit.id}
                style={[styles.topHabitRow, { borderBottomColor: theme.border }]}
              >
                <View style={styles.topHabitLeft}>
                  <Text style={styles.topHabitRank}>#{index + 1}</Text>
                  <Text style={styles.topHabitEmoji}>{habit.emoji}</Text>
                  <Text style={[styles.topHabitName, { color: theme.text }]}>
                    {habit.name}
                  </Text>
                </View>
                <View style={styles.topHabitRight}>
                  <Text style={[styles.topHabitStreak, { color: theme.primary }]}>
                    {habit.streak || 0}
                  </Text>
                  <Text style={[styles.topHabitStreakLabel, { color: theme.textSecondary }]}>
                    day streak
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Motivational Quote */}
        <View style={[styles.quoteCard, { backgroundColor: theme.surface }]}>
          <Text style={styles.quoteEmoji}>💭</Text>
          <Text style={[styles.quoteText, { color: theme.text }]}>{quote}</Text>
        </View>

        {/* Empty State */}
        {habits.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📊</Text>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>
              No Stats Yet
            </Text>
            <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
              Start tracking habits to see your progress here
            </Text>
          </View>
        )}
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
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  streakEmoji: {
    fontSize: 48,
    marginRight: 16,
  },
  streakNumber: {
    fontSize: 56,
    fontWeight: 'bold',
    marginRight: 8,
  },
  streakLabel: {
    fontSize: 20,
  },
  chartContainer: {
    alignItems: 'center',
    marginVertical: 8,
  },
  chart: {
    borderRadius: 16,
  },
  topHabitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  topHabitLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  topHabitRank: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7B61FF',
    marginRight: 12,
    width: 30,
  },
  topHabitEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  topHabitName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  topHabitRight: {
    alignItems: 'flex-end',
  },
  topHabitStreak: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  topHabitStreakLabel: {
    fontSize: 12,
  },
  quoteCard: {
    marginHorizontal: 16,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  quoteEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  quoteText: {
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 24,
    fontStyle: 'italic',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  emptyEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    textAlign: 'center',
  },
});
