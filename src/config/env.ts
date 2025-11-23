// Environment Configuration
// In production, use expo-constants to load from app.config.js extra fields

export const ENV = {
  // OpenAI Configuration
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',

  // Supabase Configuration
  SUPABASE_URL: process.env.SUPABASE_URL || 'https://your-project.supabase.co',
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || 'your-anon-key',

  // Stripe Configuration (for premium subscriptions)
  STRIPE_PUBLISHABLE_KEY: process.env.STRIPE_PUBLISHABLE_KEY || '',

  // Feature Flags
  ENABLE_AI_FEATURES: process.env.ENABLE_AI_FEATURES === 'true',
  ENABLE_CLOUD_SYNC: process.env.ENABLE_CLOUD_SYNC === 'true',
  ENABLE_PREMIUM_FEATURES: process.env.ENABLE_PREMIUM_FEATURES === 'true',
};

// Validate required environment variables
export const validateEnv = () => {
  const warnings: string[] = [];

  if (!ENV.OPENAI_API_KEY) {
    warnings.push('OPENAI_API_KEY not set - AI features will use mock data');
  }

  if (!ENV.SUPABASE_URL || ENV.SUPABASE_URL.includes('your-project')) {
    warnings.push('SUPABASE_URL not configured - Cloud sync disabled');
  }

  if (!ENV.STRIPE_PUBLISHABLE_KEY) {
    warnings.push('STRIPE_PUBLISHABLE_KEY not set - Premium purchases unavailable');
  }

  if (warnings.length > 0 && __DEV__) {
    console.warn('⚠️ Environment Configuration Warnings:');
    warnings.forEach(warning => console.warn(`  - ${warning}`));
  }

  return warnings.length === 0;
};
