import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  frequency: 'daily' | 'weekly' | 'custom';
  reminderTime?: string;
  completedDates: string[];
  createdAt: string;
  streak: number;
}

export interface UserProfile {
  name: string;
  email: string;
  age?: number;
  timeZone?: string;
}

const HABITS_KEY = '@dailyflow_habits';
const THEME_KEY = '@dailyflow_theme';
const ONBOARDING_KEY = '@dailyflow_onboarding';
const PROFILE_KEY = '@dailyflow_profile';

// Habit Storage
export const getHabits = async (): Promise<Habit[]> => {
  try {
    const habits = await AsyncStorage.getItem(HABITS_KEY);
    return habits ? JSON.parse(habits) : [];
  } catch (error) {
    console.error('Error getting habits:', error);
    return [];
  }
};

export const saveHabit = async (habit: Habit): Promise<void> => {
  try {
    const habits = await getHabits();
    habits.push(habit);
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error('Error saving habit:', error);
  }
};

export const updateHabit = async (habitId: string, updatedHabit: Partial<Habit>): Promise<void> => {
  try {
    const habits = await getHabits();
    const index = habits.findIndex(h => h.id === habitId);
    if (index !== -1) {
      habits[index] = { ...habits[index], ...updatedHabit };
      await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    }
  } catch (error) {
    console.error('Error updating habit:', error);
  }
};

export const deleteHabit = async (habitId: string): Promise<void> => {
  try {
    const habits = await getHabits();
    const filtered = habits.filter(h => h.id !== habitId);
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting habit:', error);
  }
};

export const toggleHabitCompletion = async (habitId: string, date: string): Promise<void> => {
  try {
    const habits = await getHabits();
    const habit = habits.find(h => h.id === habitId);
    if (habit) {
      const isCompleted = habit.completedDates.includes(date);
      if (isCompleted) {
        habit.completedDates = habit.completedDates.filter(d => d !== date);
        habit.streak = Math.max(0, habit.streak - 1);
      } else {
        habit.completedDates.push(date);
        habit.streak = (habit.streak || 0) + 1;
      }
      await updateHabit(habitId, habit);
    }
  } catch (error) {
    console.error('Error toggling habit completion:', error);
  }
};

// Theme Storage
export const getTheme = async (): Promise<'light' | 'dark'> => {
  try {
    const theme = await AsyncStorage.getItem(THEME_KEY);
    return (theme as 'light' | 'dark') || 'light';
  } catch (error) {
    console.error('Error getting theme:', error);
    return 'light';
  }
};

export const saveTheme = async (theme: 'light' | 'dark'): Promise<void> => {
  try {
    await AsyncStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

// Onboarding Storage
export const hasCompletedOnboarding = async (): Promise<boolean> => {
  try {
    const completed = await AsyncStorage.getItem(ONBOARDING_KEY);
    return completed === 'true';
  } catch (error) {
    console.error('Error checking onboarding:', error);
    return false;
  }
};

export const setOnboardingComplete = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
  } catch (error) {
    console.error('Error setting onboarding complete:', error);
  }
};

// Profile Storage
export const getProfile = async (): Promise<UserProfile | null> => {
  try {
    const profile = await AsyncStorage.getItem(PROFILE_KEY);
    return profile ? JSON.parse(profile) : null;
  } catch (error) {
    console.error('Error getting profile:', error);
    return null;
  }
};

export const saveProfile = async (profile: UserProfile): Promise<void> => {
  try {
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error('Error saving profile:', error);
  }
};
