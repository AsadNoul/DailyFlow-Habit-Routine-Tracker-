import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ButtonGradient } from '../../components/ButtonGradient';
import { Theme } from '../../theme/colors';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../../theme/colors';

type WelcomeScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation, theme }) => {
  return (
    <LinearGradient
      colors={gradients.primary}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.emoji}>🌱</Text>
            <Text style={styles.title}>DailyFlow</Text>
            <Text style={styles.subtitle}>Habit & Routine Tracker</Text>
          </View>

          <View style={styles.description}>
            <Text style={styles.descriptionText}>
              Build better habits, one day at a time.
            </Text>
            <Text style={styles.descriptionText}>
              Track your progress, stay motivated, and achieve your goals.
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <ButtonGradient
              title="Get Started"
              onPress={() => navigation.navigate('FocusArea')}
              gradient={['#FFFFFF', '#F0F0F0']}
              textStyle={styles.buttonText}
            />
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 24,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  description: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  descriptionText: {
    fontSize: 17,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    opacity: 0.95,
  },
  buttonContainer: {
    marginBottom: 20,
  },
  buttonText: {
    color: '#7B61FF',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
