import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Theme } from '../../theme/colors';
import { InputField } from '../../components/InputField';
import { ButtonGradient } from '../../components/ButtonGradient';
import { saveHabit, Habit } from '../../utils/storage';

type AddHabitScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

const emojiOptions = ['💧', '🏃', '📚', '🧘', '💪', '🥗', '😴', '✍️', '🎯', '📝', '🎨', '🎵'];
const frequencyOptions = ['daily', 'weekly', 'custom'] as const;

export const AddHabitScreen: React.FC<AddHabitScreenProps> = ({ navigation, theme }) => {
  const [habitName, setHabitName] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('💧');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'custom'>('daily');
  const [errors, setErrors] = useState<{ habitName?: string }>({});

  const validateForm = () => {
    const newErrors: { habitName?: string } = {};

    if (!habitName.trim()) {
      newErrors.habitName = 'Please enter a habit name';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    const newHabit: Habit = {
      id: Date.now().toString(),
      name: habitName.trim(),
      emoji: selectedEmoji,
      frequency,
      completedDates: [],
      createdAt: new Date().toISOString(),
      streak: 0,
    };

    await saveHabit(newHabit);
    navigation.navigate('ReminderSetup', { habitId: newHabit.id });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={[styles.backText, { color: theme.primary }]}>← Back</Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.text }]}>
            Create New Habit
          </Text>
        </View>

        <View style={styles.form}>
          <InputField
            label="Habit Name"
            placeholder="e.g., Drink 8 glasses of water"
            value={habitName}
            onChangeText={(text) => {
              setHabitName(text);
              setErrors({ ...errors, habitName: undefined });
            }}
            theme={theme}
            error={errors.habitName}
            autoFocus
          />

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Choose an Emoji
            </Text>
            <View style={styles.emojiGrid}>
              {emojiOptions.map((emoji) => (
                <TouchableOpacity
                  key={emoji}
                  style={[
                    styles.emojiButton,
                    {
                      backgroundColor: selectedEmoji === emoji ? theme.primary : theme.card,
                      borderColor: selectedEmoji === emoji ? theme.primary : theme.border,
                    },
                  ]}
                  onPress={() => setSelectedEmoji(emoji)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.emojiText}>{emoji}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Frequency
            </Text>
            <View style={styles.frequencyContainer}>
              {frequencyOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.frequencyChip,
                    {
                      backgroundColor: frequency === option ? theme.primary : theme.card,
                      borderColor: frequency === option ? theme.primary : theme.border,
                    },
                  ]}
                  onPress={() => setFrequency(option)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.frequencyText,
                      {
                        color: frequency === option ? '#FFFFFF' : theme.text,
                      },
                    ]}
                  >
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.infoBox}>
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              💡 You'll be able to set reminders on the next screen
            </Text>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <ButtonGradient
            title="Continue to Reminders"
            onPress={handleSave}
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
    paddingBottom: 32,
  },
  header: {
    marginTop: 16,
    marginBottom: 24,
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    fontSize: 17,
    fontWeight: '600',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  form: {
    flex: 1,
  },
  section: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 12,
  },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  emojiButton: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  emojiText: {
    fontSize: 32,
  },
  frequencyContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  frequencyChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
  },
  frequencyText: {
    fontSize: 15,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: 'rgba(123, 97, 255, 0.1)',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
  buttonContainer: {
    marginTop: 24,
  },
});
