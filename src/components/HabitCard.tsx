import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Habit } from '../utils/storage';
import { Theme } from '../theme/colors';

interface HabitCardProps {
  habit: Habit;
  theme: Theme;
  onToggle: () => void;
  isCompletedToday: boolean;
}

export const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  theme,
  onToggle,
  isCompletedToday,
}) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    onToggle();
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: theme.card,
          borderColor: isCompletedToday ? theme.accent : theme.border,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <TouchableOpacity
        onPress={handlePress}
        style={styles.content}
        activeOpacity={0.7}
      >
        <View style={styles.leftSection}>
          <Text style={styles.emoji}>{habit.emoji}</Text>
          <View style={styles.textContainer}>
            <Text style={[styles.habitName, { color: theme.text }]}>
              {habit.name}
            </Text>
            <Text style={[styles.streak, { color: theme.textSecondary }]}>
              🔥 {habit.streak || 0} day streak
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: isCompletedToday ? theme.accent : 'transparent',
              borderColor: isCompletedToday ? theme.accent : theme.border,
            },
          ]}
        >
          {isCompletedToday && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderWidth: 2,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  emoji: {
    fontSize: 36,
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  habitName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  streak: {
    fontSize: 14,
  },
  checkbox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
