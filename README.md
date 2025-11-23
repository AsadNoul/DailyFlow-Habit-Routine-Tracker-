# 🌱 DailyFlow - Habit & Routine Tracker

<div align="center">

**Build better habits, one day at a time**

[![TypeScript](https://img.shields.io/badge/TypeScript-4.9+-blue.svg)](https://www.typescriptlang.org/)
[![React Native](https://img.shields.io/badge/React%20Native-0.76+-green.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2052-000020.svg)](https://expo.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

---

## ✨ Features

### Core Features
- 🎯 **Smart Habit Tracking** - Create and track daily, weekly, or custom habits
- 📊 **Progress Analytics** - Visualize your streaks and weekly consistency
- 🔔 **Smart Reminders** - Never miss a habit with customizable notifications
- 🌓 **Dark/Light Mode** - Beautiful iOS-inspired design with theme support
- 💫 **Animated UI** - Smooth animations and gradient effects

### Premium Features
- 🤖 **AI-Powered Suggestions** - Get personalized habit recommendations using OpenAI
- ☁️ **Cloud Sync** - Sync your habits across all devices with Supabase
- 📈 **Advanced Analytics** - Deeper insights into your habit patterns
- 🎨 **Custom Themes** - Personalize your experience
- 🏆 **Achievements & Badges** - Unlock rewards for consistency
- 📱 **Home Screen Widgets** - Track habits without opening the app
- 💎 **Priority Support** - Get help when you need it

### Integrations
- 🍎 **Apple Health** - Sync with HealthKit (iOS)
- 📤 **Social Sharing** - Share your progress and milestones
- 💳 **In-App Purchases** - Stripe & Apple/Google IAP support

---

## 🚀 Quick Start

### Prerequisites

```bash
Node.js 18+
npm or yarn
Expo CLI
iOS Simulator or Android Emulator
```

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/dailyflow-habit-tracker.git
cd dailyflow-habit-tracker
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your API keys:
```env
OPENAI_API_KEY=your_openai_key
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_key
STRIPE_PUBLISHABLE_KEY=your_stripe_key
```

4. **Set up Supabase database**
- Create a project at [supabase.com](https://supabase.com)
- Run the SQL in `supabase-schema.sql` in your SQL editor
- Enable Google/Apple OAuth providers in Authentication settings

5. **Run the app**
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

---

## 📱 Screenshots

### Onboarding Flow
- Welcome screen with gradient design
- Focus area selection (Health, Productivity, Mindfulness, Fitness)
- Theme customization (Light/Dark)
- Social authentication (Google, Apple)

### Main App
- **Home Dashboard** - Progress ring, habit cards, quick actions
- **Add Habit** - Emoji picker, frequency selection, validation
- **Stats** - Streak tracking, weekly charts, top habits
- **AI Suggestions** - Personalized habit recommendations
- **Premium** - Subscription plans and features
- **Profile** - User settings and Apple Health sync
- **Settings** - Preferences and account management

---

## 🏗️ Architecture

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ButtonGradient.tsx
│   ├── HabitCard.tsx
│   ├── ProgressRing.tsx
│   └── InputField.tsx
├── screens/            # All app screens (15 total)
│   ├── Onboarding/
│   ├── Home/
│   ├── AddHabit/
│   ├── Stats/
│   ├── Premium/
│   ├── Profile/
│   ├── Settings/
│   ├── AIHabits/
│   ├── Reminder/
│   └── Success/
├── navigation/         # React Navigation setup
│   └── AppNavigator.tsx
├── services/          # External service integrations
│   ├── ai.ts          # OpenAI integration
│   ├── supabase.ts    # Supabase client
│   ├── payments.ts    # IAP & Stripe
│   ├── health.ts      # Apple Health
│   └── sharing.ts     # Social sharing
├── utils/             # Utility functions
│   ├── storage.ts     # AsyncStorage helpers
│   └── notifications.ts
├── theme/             # Design system
│   └── colors.ts
└── config/            # App configuration
    └── env.ts
```

### Tech Stack

**Frontend:**
- React Native 0.76+
- Expo SDK 52
- TypeScript 4.9+
- React Navigation 6.x

**State & Data:**
- AsyncStorage (local persistence)
- Supabase (cloud sync & auth)
- Expo SecureStore (sensitive data)

**UI & Animations:**
- expo-linear-gradient
- react-native-svg
- react-native-chart-kit
- React Native Animated API

**External Services:**
- OpenAI GPT-3.5 (AI suggestions)
- Supabase (auth & database)
- Stripe (web payments)
- Apple/Google IAP (mobile payments)
- Apple HealthKit (iOS health data)

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file with the following:

```env
# OpenAI Configuration
OPENAI_API_KEY=sk-...
ENABLE_AI_FEATURES=true

# Supabase Configuration
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=eyJ...
ENABLE_CLOUD_SYNC=true

# Stripe Configuration
STRIPE_PUBLISHABLE_KEY=pk_test_...
ENABLE_PREMIUM_FEATURES=true
```

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase-schema.sql` in the SQL editor
3. Enable Authentication providers:
   - Google OAuth
   - Apple Sign In
4. Set up Row Level Security (RLS) policies (included in schema)

### OpenAI Setup

1. Create an account at [platform.openai.com](https://platform.openai.com)
2. Generate an API key
3. Add to `.env` file
4. Ensure billing is set up for API access

### Payment Setup

**iOS (App Store):**
1. Configure products in App Store Connect
2. Set product IDs in `src/services/payments.ts`
3. Enable In-App Purchase capability in Xcode

**Android (Google Play):**
1. Configure products in Google Play Console
2. Set product IDs in `src/services/payments.ts`
3. Enable Billing library

**Web (Stripe):**
1. Create account at [stripe.com](https://stripe.com)
2. Add publishable key to `.env`
3. Implement backend webhook handler

---

## 📊 Features Breakdown

### 1. AI-Powered Habit Suggestions

Uses OpenAI GPT-3.5 to generate personalized habit recommendations based on user goals:

```typescript
import { generateHabits } from './src/services/ai';

const suggestions = await generateHabits('I want to improve my focus and health');
// Returns: [{ name, emoji, description, category }, ...]
```

**Fallback:** If OpenAI is not configured, uses intelligent keyword matching with curated suggestions.

### 2. Cloud Sync with Supabase

Real-time sync of habits across devices:

```typescript
import { syncHabitsToCloud, fetchHabitsFromCloud } from './src/services/supabase';

// Sync local habits to cloud
await syncHabitsToCloud(userId, localHabits);

// Fetch habits from cloud
const cloudHabits = await fetchHabitsFromCloud(userId);
```

**Features:**
- Real-time updates
- Conflict resolution
- Automatic backups
- Row-level security

### 3. Premium Subscriptions

Supports multiple payment platforms:

```typescript
import { purchaseProduct, getProducts } from './src/services/payments';

// Get available products
const products = await getProducts();

// Purchase a product
const success = await purchaseProduct('com.dailyflow.premium.monthly');
```

**Supported Plans:**
- Monthly: $1.99/month
- Yearly: $14.99/year (37% savings)
- Lifetime: $19.99 one-time

### 4. Apple Health Integration

Sync habit completions with HealthKit:

```typescript
import { syncHabitToHealth, getTodayHealthData } from './src/services/health';

// Sync meditation habit to HealthKit
await syncHabitToHealth('meditation', 10); // 10 minutes

// Get today's health data
const healthData = await getTodayHealthData();
// Returns: { steps, activeMinutes, sleepHours, waterIntake }
```

### 5. Social Sharing

Share progress on social media:

```typescript
import { shareStreak, shareWeeklyProgress } from './src/services/sharing';

// Share streak achievement
await shareStreak(30, 'Morning Meditation');

// Share weekly progress
await shareWeeklyProgress(15, 21); // 15 out of 21 completed
```

### 6. Home Screen Widgets

See [WIDGET_SETUP.md](WIDGET_SETUP.md) for detailed widget implementation guide.

---

## 🧪 Testing

```bash
# Run TypeScript type checking
npm run tsc

# Run linter
npm run lint

# Run tests (when added)
npm test
```

---

## 📦 Build & Deploy

### iOS

```bash
# Create production build
eas build --platform ios

# Submit to App Store
eas submit --platform ios
```

### Android

```bash
# Create production build
eas build --platform android

# Submit to Google Play
eas submit --platform android
```

### Web

```bash
# Build for web
npm run build:web

# Deploy to Netlify/Vercel
# Follow platform-specific deployment guides
```

---

## 🔒 Security & Privacy

- All sensitive data encrypted with Expo SecureStore
- Row-level security (RLS) enabled in Supabase
- No third-party analytics or tracking
- User data never sold or shared
- GDPR and CCPA compliant
- Option to delete all data

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Design inspired by Apple Fitness and Calm
- Icons from SF Symbols and Material Design
- Charts powered by react-native-chart-kit
- AI powered by OpenAI
- Backend by Supabase

---

## 📞 Support

- 📧 Email: support@dailyflow.app
- 🐦 Twitter: [@dailyflowapp](https://twitter.com/dailyflowapp)
- 💬 Discord: [Join our community](https://discord.gg/dailyflow)
- 📖 Docs: [docs.dailyflow.app](https://docs.dailyflow.app)

---

## 🗺️ Roadmap

- [ ] Team challenges and accountability partners
- [ ] Habit templates and community sharing
- [ ] Advanced analytics with AI insights
- [ ] Integration with more fitness apps
- [ ] Desktop app (Electron)
- [ ] Browser extension
- [ ] Apple Watch app
- [ ] Wear OS app

---

<div align="center">

**Made with ❤️ for better habits**

[Website](https://dailyflow.app) · [App Store](https://apps.apple.com) · [Google Play](https://play.google.com)

</div>
