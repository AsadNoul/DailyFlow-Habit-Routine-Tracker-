import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Theme } from '../../theme/colors';
import { HabitCard } from '../../components/HabitCard';
import { ProgressRing } from '../../components/ProgressRing';
import { Habit, getHabits, toggleHabitCompletion, getProfile } from '../../utils/storage';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../../theme/colors';

type HomeScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation, theme }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [userName, setUserName] = useState('Friend');
  const [refreshing, setRefreshing] = useState(false);

  const loadHabits = async () => {
    const loadedHabits = await getHabits();
    setHabits(loadedHabits);

    const profile = await getProfile();
    if (profile?.name) {
      setUserName(profile.name);
    }
  };

  useEffect(() => {
    loadHabits();
    const unsubscribe = navigation.addListener('focus', () => {
      loadHabits();
    });
    return unsubscribe;
  }, [navigation]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHabits();
    setRefreshing(false);
  };

  const getTodayString = () => {
    return new Date().toISOString().split('T')[0];
  };

  const isCompletedToday = (habit: Habit) => {
    return habit.completedDates.includes(getTodayString());
  };

  const handleToggleHabit = async (habitId: string) => {
    await toggleHabitCompletion(habitId, getTodayString());
    await loadHabits();
  };

  const getProgress = () => {
    if (habits.length === 0) return 0;
    const completedToday = habits.filter(h => isCompletedToday(h)).length;
    return completedToday / habits.length;
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <LinearGradient
        colors={gradients.primary}
        style={styles.gradientHeader}
      >
        <Text style={styles.greeting}>
          {getGreeting()}, {userName} 👋
        </Text>
        <Text style={styles.subGreeting}>
          {habits.length === 0
            ? "Let's start building great habits!"
            : `${Math.round(getProgress() * 100)}% complete today`}
        </Text>
      </LinearGradient>

      {habits.length > 0 && (
        <View style={styles.progressContainer}>
          <ProgressRing
            progress={getProgress()}
            theme={theme}
            label="Today"
            size={160}
          />
        </View>
      )}

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={[styles.quickActionButton, { backgroundColor: theme.card, borderColor: theme.border }]}
          onPress={() => navigation.navigate('Stats')}
          activeOpacity={0.7}
        >
          <Text style={styles.quickActionEmoji}>📊</Text>
          <Text style={[styles.quickActionText, { color: theme.text }]}>Stats</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickActionButton, { backgroundColor: theme.card, borderColor: theme.border }]}
          onPress={() => navigation.navigate('AIHabits')}
          activeOpacity={0.7}
        >
          <Text style={styles.quickActionEmoji}>✨</Text>
          <Text style={[styles.quickActionText, { color: theme.text }]}>AI Suggestions</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickActionButton, { backgroundColor: theme.card, borderColor: theme.border }]}
          onPress={() => navigation.navigate('Settings')}
          activeOpacity={0.7}
        >
          <Text style={styles.quickActionEmoji}>⚙️</Text>
          <Text style={[styles.quickActionText, { color: theme.text }]}>Settings</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        {habits.length === 0 ? 'No habits yet' : 'Your Habits'}
      </Text>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyEmoji}>🌱</Text>
      <Text style={[styles.emptyTitle, { color: theme.text }]}>
        Start Your Journey
      </Text>
      <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
        Tap the + button below to create your first habit
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HabitCard
            habit={item}
            theme={theme}
            onToggle={() => handleToggleHabit(item.id)}
            isCompletedToday={isCompletedToday(item)}
          />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.primary }]}
        onPress={() => navigation.navigate('AddHabit')}
        activeOpacity={0.8}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: 100,
  },
  headerContainer: {
    marginBottom: 16,
  },
  gradientHeader: {
    padding: 24,
    paddingTop: 40,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subGreeting: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  progressContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  quickActionButton: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    flex: 1,
    marginHorizontal: 4,
  },
  quickActionEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 13,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginHorizontal: 16,
    marginBottom: 8,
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
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '300',
  },
});
