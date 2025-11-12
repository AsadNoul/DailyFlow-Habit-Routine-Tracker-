import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Theme } from '../../theme/colors';
import { ButtonGradient } from '../../components/ButtonGradient';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../../theme/colors';

type PremiumScreenProps = {
  navigation: StackNavigationProp<any>;
  theme: Theme;
};

interface PricingPlan {
  id: string;
  title: string;
  price: string;
  period: string;
  badge?: string;
  savings?: string;
}

const pricingPlans: PricingPlan[] = [
  { id: 'monthly', title: 'Monthly', price: '$1.99', period: '/month', badge: '' },
  {
    id: 'yearly',
    title: 'Yearly',
    price: '$14.99',
    period: '/year',
    badge: 'BEST VALUE',
    savings: 'Save 37%',
  },
  { id: 'lifetime', title: 'Lifetime', price: '$19.99', period: 'one-time', badge: '🔥 POPULAR' },
];

const features = [
  { icon: '✨', text: 'AI-Powered Habit Suggestions' },
  { icon: '☁️', text: 'Cloud Sync Across Devices' },
  { icon: '📊', text: 'Advanced Analytics & Insights' },
  { icon: '🎨', text: 'Custom Themes & Icons' },
  { icon: '🏆', text: 'Achievements & Badges' },
  { icon: '📱', text: 'Widget Support' },
  { icon: '🔔', text: 'Smart Reminder System' },
  { icon: '📈', text: 'Streak Freeze & Protection' },
  { icon: '🎯', text: 'Goal Setting & Tracking' },
  { icon: '❤️', text: 'Priority Support' },
];

export const PremiumScreen: React.FC<PremiumScreenProps> = ({ navigation, theme }) => {
  const [selectedPlan, setSelectedPlan] = useState('yearly');

  const handleStartTrial = () => {
    // Placeholder for in-app purchase
    // In production, implement Stripe or App Store/Play Store IAP
    alert('Premium upgrade coming soon!');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <LinearGradient colors={gradients.primary} style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.closeButton}
            activeOpacity={0.7}
          >
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.headerEmoji}>💎</Text>
          <Text style={styles.headerTitle}>Upgrade to Premium</Text>
          <Text style={styles.headerSubtitle}>
            Unlock all features and supercharge your habits
          </Text>
        </LinearGradient>

        {/* Features List */}
        <View style={styles.featuresSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            What You'll Get
          </Text>
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <View
                key={index}
                style={[styles.featureItem, { backgroundColor: theme.card }]}
              >
                <Text style={styles.featureIcon}>{feature.icon}</Text>
                <Text style={[styles.featureText, { color: theme.text }]}>
                  {feature.text}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Pricing Plans */}
        <View style={styles.pricingSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Choose Your Plan</Text>
          {pricingPlans.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[
                styles.pricingCard,
                {
                  backgroundColor: theme.card,
                  borderColor: selectedPlan === plan.id ? theme.primary : theme.border,
                  borderWidth: selectedPlan === plan.id ? 2 : 1,
                },
              ]}
              onPress={() => setSelectedPlan(plan.id)}
              activeOpacity={0.7}
            >
              {plan.badge && (
                <View style={[styles.badge, { backgroundColor: theme.accent }]}>
                  <Text style={styles.badgeText}>{plan.badge}</Text>
                </View>
              )}
              <View style={styles.pricingContent}>
                <View style={styles.pricingLeft}>
                  <Text style={[styles.planTitle, { color: theme.text }]}>{plan.title}</Text>
                  {plan.savings && (
                    <Text style={[styles.savings, { color: theme.accent }]}>
                      {plan.savings}
                    </Text>
                  )}
                </View>
                <View style={styles.pricingRight}>
                  <Text style={[styles.price, { color: theme.primary }]}>{plan.price}</Text>
                  <Text style={[styles.period, { color: theme.textSecondary }]}>
                    {plan.period}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* CTA Button */}
        <View style={styles.ctaContainer}>
          <ButtonGradient title="Start Free Trial" onPress={handleStartTrial} />
          <Text style={[styles.disclaimer, { color: theme.textSecondary }]}>
            7-day free trial • Cancel anytime • No commitment
          </Text>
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
    paddingBottom: 32,
  },
  header: {
    padding: 24,
    paddingTop: 40,
    alignItems: 'center',
    marginBottom: 24,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 24,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
  },
  featuresSection: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  featureText: {
    fontSize: 13,
    flex: 1,
  },
  pricingSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  pricingCard: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 12,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  pricingContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pricingLeft: {
    flex: 1,
  },
  planTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  savings: {
    fontSize: 14,
    fontWeight: '600',
  },
  pricingRight: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  period: {
    fontSize: 14,
  },
  ctaContainer: {
    paddingHorizontal: 24,
  },
  disclaimer: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 12,
  },
});
