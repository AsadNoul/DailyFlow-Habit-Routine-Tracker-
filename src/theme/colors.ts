export interface Theme {
  background: string;
  surface: string;
  card: string;
  text: string;
  textSecondary: string;
  primary: string;
  accent: string;
  success: string;
  error: string;
  warning: string;
  border: string;
  shadow: string;
}

export const LightTheme: Theme = {
  background: '#FFFFFF',
  surface: '#F8F9FA',
  card: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#6B7280',
  primary: '#7B61FF',
  accent: '#00E6A1',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  border: '#E5E7EB',
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const DarkTheme: Theme = {
  background: '#0A0A0A',
  surface: '#1A1A1A',
  card: '#252525',
  text: '#FFFFFF',
  textSecondary: '#9CA3AF',
  primary: '#7B61FF',
  accent: '#00E6A1',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  border: '#374151',
  shadow: 'rgba(0, 0, 0, 0.3)',
};

export const gradients = {
  primary: ['#7B61FF', '#00E6A1'] as const,
  secondary: ['#FF6B6B', '#FFD93D'] as const,
  success: ['#10B981', '#34D399'] as const,
  dark: ['#1A1A1A', '#252525'] as const,
};
