import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Animated } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Theme } from '../../theme/colors';
import { ButtonGradient } from '../../components/ButtonGradient';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../../theme/colors';

type SuccessScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

export const SuccessScreen: React.FC<SuccessScreenProps> = ({ navigation, theme }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleViewDashboard = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  const handleAddAnotherHabit = () => {
    navigation.navigate('AddHabit');
  };

  return (
    <LinearGradient colors={gradients.primary} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Animated.View
            style={[
              styles.emojiContainer,
              {
                transform: [{ scale: scaleAnim }],
                opacity: fadeAnim,
              },
            ]}
          >
            <Text style={styles.emoji}>🎉</Text>
          </Animated.View>

          <Animated.View style={{ opacity: fadeAnim }}>
            <Text style={styles.title}>Awesome!</Text>
            <Text style={styles.subtitle}>You're on your way to building better habits</Text>

            <View style={styles.messageContainer}>
              <View style={styles.messageRow}>
                <Text style={styles.messageEmoji}>✅</Text>
                <Text style={styles.messageText}>Habit created successfully</Text>
              </View>
              <View style={styles.messageRow}>
                <Text style={styles.messageEmoji}>🔔</Text>
                <Text style={styles.messageText}>Reminders are ready</Text>
              </View>
              <View style={styles.messageRow}>
                <Text style={styles.messageEmoji}>🚀</Text>
                <Text style={styles.messageText}>Start tracking today!</Text>
              </View>
            </View>
          </Animated.View>

          <Animated.View style={[styles.buttonContainer, { opacity: fadeAnim }]}>
            <ButtonGradient
              title="View Dashboard"
              onPress={handleViewDashboard}
              gradient={['#FFFFFF', '#F0F0F0']}
              textStyle={styles.primaryButtonText}
            />
            <ButtonGradient
              title="Add Another Habit"
              onPress={handleAddAnotherHabit}
              gradient={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
              textStyle={styles.secondaryButtonText}
              style={styles.secondaryButton}
            />
          </Animated.View>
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
  emojiContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emoji: {
    fontSize: 120,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.95,
    marginBottom: 40,
  },
  messageContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    padding: 24,
    marginTop: 20,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  messageEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  messageText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  buttonContainer: {
    gap: 12,
    marginBottom: 20,
  },
  primaryButtonText: {
    color: '#7B61FF',
    fontWeight: 'bold',
    fontSize: 17,
  },
  secondaryButton: {
    shadowOpacity: 0,
    elevation: 0,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 17,
  },
});
