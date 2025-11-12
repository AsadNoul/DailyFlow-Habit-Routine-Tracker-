import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Platform,
  Switch,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Theme } from '../../theme/colors';
import { ButtonGradient } from '../../components/ButtonGradient';
import { updateHabit } from '../../utils/storage';

type ReminderSetupScreenProps = {
  navigation: StackNavigationProp<any>;
  route: { params: { habitId: string } };
  theme: Theme;
};

export const ReminderSetupScreen: React.FC<ReminderSetupScreenProps> = ({
  navigation,
  route,
  theme,
}) => {
  const { habitId } = route.params;
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [selectedHour, setSelectedHour] = useState(9);
  const [selectedMinute, setSelectedMinute] = useState(0);

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = [0, 15, 30, 45];

  const handleSave = async () => {
    if (reminderEnabled) {
      const reminderTime = `${selectedHour.toString().padStart(2, '0')}:${selectedMinute.toString().padStart(2, '0')}`;
      await updateHabit(habitId, { reminderTime });
      // In the notification setup section, we'll schedule the actual notification
    }

    navigation.navigate('Success');
  };

  const handleSkip = () => {
    navigation.navigate('Success');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>
            Set Reminder
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Get notified to stay on track
          </Text>
        </View>

        <View style={styles.toggleContainer}>
          <View style={styles.toggleRow}>
            <View>
              <Text style={[styles.toggleTitle, { color: theme.text }]}>
                Enable Reminder
              </Text>
              <Text style={[styles.toggleDescription, { color: theme.textSecondary }]}>
                Receive daily notifications
              </Text>
            </View>
            <Switch
              value={reminderEnabled}
              onValueChange={setReminderEnabled}
              trackColor={{ false: theme.border, true: theme.accent }}
              thumbColor={reminderEnabled ? '#FFFFFF' : '#F4F3F4'}
            />
          </View>
        </View>

        {reminderEnabled && (
          <View style={styles.timePickerContainer}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Select Time
            </Text>

            <View style={styles.timePicker}>
              {/* Hour Picker */}
              <View style={styles.pickerColumn}>
                <Text style={[styles.pickerLabel, { color: theme.textSecondary }]}>
                  Hour
                </Text>
                <ScrollView
                  style={[styles.scrollPicker, { backgroundColor: theme.card }]}
                  showsVerticalScrollIndicator={false}
                >
                  {hours.map((hour) => (
                    <TouchableOpacity
                      key={hour}
                      style={[
                        styles.pickerItem,
                        selectedHour === hour && {
                          backgroundColor: theme.primary,
                        },
                      ]}
                      onPress={() => setSelectedHour(hour)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.pickerItemText,
                          {
                            color: selectedHour === hour ? '#FFFFFF' : theme.text,
                          },
                        ]}
                      >
                        {hour.toString().padStart(2, '0')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <Text style={[styles.colon, { color: theme.text }]}>:</Text>

              {/* Minute Picker */}
              <View style={styles.pickerColumn}>
                <Text style={[styles.pickerLabel, { color: theme.textSecondary }]}>
                  Minute
                </Text>
                <View style={[styles.scrollPicker, { backgroundColor: theme.card }]}>
                  {minutes.map((minute) => (
                    <TouchableOpacity
                      key={minute}
                      style={[
                        styles.pickerItem,
                        selectedMinute === minute && {
                          backgroundColor: theme.primary,
                        },
                      ]}
                      onPress={() => setSelectedMinute(minute)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.pickerItemText,
                          {
                            color: selectedMinute === minute ? '#FFFFFF' : theme.text,
                          },
                        ]}
                      >
                        {minute.toString().padStart(2, '0')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            <View style={[styles.timeDisplay, { backgroundColor: theme.card }]}>
              <Text style={[styles.timeDisplayText, { color: theme.text }]}>
                🔔 Daily at {selectedHour.toString().padStart(2, '0')}:
                {selectedMinute.toString().padStart(2, '0')}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.buttonContainer}>
          <ButtonGradient
            title={reminderEnabled ? 'Save Reminder' : 'Skip for Now'}
            onPress={reminderEnabled ? handleSave : handleSkip}
          />
          {reminderEnabled && (
            <TouchableOpacity
              onPress={handleSkip}
              style={styles.skipButton}
              activeOpacity={0.7}
            >
              <Text style={[styles.skipText, { color: theme.textSecondary }]}>
                Skip for now
              </Text>
            </TouchableOpacity>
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
  toggleContainer: {
    marginBottom: 32,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  toggleDescription: {
    fontSize: 14,
  },
  timePickerContainer: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  timePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  pickerColumn: {
    alignItems: 'center',
  },
  pickerLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  scrollPicker: {
    height: 200,
    width: 100,
    borderRadius: 12,
  },
  pickerItem: {
    padding: 16,
    alignItems: 'center',
    borderRadius: 8,
    marginVertical: 2,
    marginHorizontal: 8,
  },
  pickerItemText: {
    fontSize: 24,
    fontWeight: '600',
  },
  colon: {
    fontSize: 32,
    fontWeight: 'bold',
    marginHorizontal: 16,
  },
  timeDisplay: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  timeDisplayText: {
    fontSize: 18,
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },
  skipButton: {
    alignItems: 'center',
    marginTop: 16,
    padding: 12,
  },
  skipText: {
    fontSize: 16,
  },
});
