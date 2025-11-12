import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ButtonGradient } from '../../components/ButtonGradient';
import { Theme } from '../../theme/colors';
import { setOnboardingComplete } from '../../utils/storage';

type LoginScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation, theme }) => {
  const handleSkip = async () => {
    await setOnboardingComplete();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  const handleGoogleLogin = async () => {
    // Placeholder for Google login
    // In production, implement OAuth with Google
    await setOnboardingComplete();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  const handleAppleLogin = async () => {
    // Placeholder for Apple login
    // In production, implement Sign in with Apple
    await setOnboardingComplete();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.emoji}>🔐</Text>
          <Text style={[styles.title, { color: theme.text }]}>
            Sign In
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Save your progress and sync across devices
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.socialButton, { backgroundColor: theme.card, borderColor: theme.border }]}
            onPress={handleGoogleLogin}
            activeOpacity={0.7}
          >
            <Text style={styles.socialButtonEmoji}>🔵</Text>
            <Text style={[styles.socialButtonText, { color: theme.text }]}>
              Continue with Google
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.socialButton, { backgroundColor: theme.card, borderColor: theme.border }]}
            onPress={handleAppleLogin}
            activeOpacity={0.7}
          >
            <Text style={styles.socialButtonEmoji}>🍎</Text>
            <Text style={[styles.socialButtonText, { color: theme.text }]}>
              Continue with Apple
            </Text>
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
            <Text style={[styles.dividerText, { color: theme.textSecondary }]}>OR</Text>
            <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
          </View>

          <ButtonGradient
            title="Skip for Now"
            onPress={handleSkip}
          />
        </View>

        <Text style={[styles.disclaimer, { color: theme.textSecondary }]}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
  },
  emoji: {
    fontSize: 72,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  socialButtonEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  socialButtonText: {
    fontSize: 17,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
  },
  disclaimer: {
    fontSize: 12,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
});
