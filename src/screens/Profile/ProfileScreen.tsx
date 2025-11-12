import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Theme } from '../../theme/colors';
import { InputField } from '../../components/InputField';
import { ButtonGradient } from '../../components/ButtonGradient';
import { getProfile, saveProfile, UserProfile } from '../../utils/storage';

type ProfileScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation, theme }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [timeZone, setTimeZone] = useState('');
  const [appleHealthSync, setAppleHealthSync] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const profile = await getProfile();
    if (profile) {
      setName(profile.name || '');
      setEmail(profile.email || '');
      setAge(profile.age?.toString() || '');
      setTimeZone(profile.timeZone || '');
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }

    setLoading(true);

    const profile: UserProfile = {
      name: name.trim(),
      email: email.trim(),
      age: age ? parseInt(age) : undefined,
      timeZone: timeZone.trim() || undefined,
    };

    await saveProfile(profile);

    setLoading(false);
    Alert.alert('Success', 'Profile updated successfully!');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Edit Profile</Text>
        </View>

        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
            <Text style={styles.avatarText}>
              {name ? name.charAt(0).toUpperCase() : '👤'}
            </Text>
          </View>
        </View>

        <View style={styles.form}>
          <InputField
            label="Full Name"
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
            theme={theme}
            autoCapitalize="words"
          />

          <InputField
            label="Email Address"
            placeholder="your@email.com"
            value={email}
            onChangeText={setEmail}
            theme={theme}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <InputField
            label="Age (Optional)"
            placeholder="Enter your age"
            value={age}
            onChangeText={setAge}
            theme={theme}
            keyboardType="number-pad"
          />

          <InputField
            label="Time Zone (Optional)"
            placeholder="e.g., America/New_York"
            value={timeZone}
            onChangeText={setTimeZone}
            theme={theme}
            autoCapitalize="none"
          />

          <View style={[styles.toggleContainer, { backgroundColor: theme.card }]}>
            <View style={styles.toggleContent}>
              <View style={styles.toggleLeft}>
                <Text style={[styles.toggleTitle, { color: theme.text }]}>
                  🍎 Sync with Apple Health
                </Text>
                <Text style={[styles.toggleDescription, { color: theme.textSecondary }]}>
                  Share habit data with Apple Health
                </Text>
              </View>
              <Switch
                value={appleHealthSync}
                onValueChange={setAppleHealthSync}
                trackColor={{ false: theme.border, true: theme.accent }}
                thumbColor={appleHealthSync ? '#FFFFFF' : '#F4F3F4'}
              />
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <ButtonGradient
            title={loading ? 'Saving...' : 'Save Changes'}
            onPress={handleSave}
            disabled={loading}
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
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 40,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  form: {
    flex: 1,
  },
  toggleContainer: {
    marginVertical: 20,
    padding: 16,
    borderRadius: 12,
  },
  toggleContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleLeft: {
    flex: 1,
    marginRight: 16,
  },
  toggleTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  toggleDescription: {
    fontSize: 13,
  },
  buttonContainer: {
    marginTop: 24,
  },
});
