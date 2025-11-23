import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import { captureRef } from 'react-native-view-shot';

export interface ShareOptions {
  title: string;
  message: string;
  url?: string;
}

// Check if sharing is available
export const isSharingAvailable = async (): Promise<boolean> => {
  return await Sharing.isAvailableAsync();
};

// Share text and image
export const shareProgress = async (options: ShareOptions): Promise<boolean> => {
  try {
    const isAvailable = await isSharingAvailable();

    if (!isAvailable) {
      console.log('Sharing not available on this device');
      return false;
    }

    const { title, message, url } = options;
    const content = url ? `${message}\n\n${url}` : message;

    // For now, we'll use the basic sharing functionality
    // In a real app, you might want to use react-native-share for more options
    await Sharing.shareAsync(content, {
      dialogTitle: title,
    });

    return true;
  } catch (error) {
    console.error('Error sharing:', error);
    return false;
  }
};

// Share streak achievement
export const shareStreak = async (streak: number, habitName: string): Promise<boolean> => {
  const messages = [
    `🔥 ${streak} day streak on "${habitName}"! Building better habits every day. #DailyFlow`,
    `Day ${streak} of my ${habitName} journey! 💪 Consistency is key. #HabitTracker #DailyFlow`,
    `${streak} days strong! ${habitName} has become part of my daily routine. 🌱 #DailyFlow`,
  ];

  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  return await shareProgress({
    title: 'Share Your Streak!',
    message: randomMessage,
  });
};

// Share weekly progress
export const shareWeeklyProgress = async (
  completedCount: number,
  totalCount: number
): Promise<boolean> => {
  const percentage = Math.round((completedCount / totalCount) * 100);
  const message = `This week I completed ${completedCount} out of ${totalCount} habits (${percentage}%)! 📊 Building better habits with DailyFlow. #Productivity #HabitTracker`;

  return await shareProgress({
    title: 'Share Your Weekly Progress!',
    message,
  });
};

// Share milestone achievement
export const shareMilestone = async (
  milestone: number,
  habitName: string
): Promise<boolean> => {
  const emojis: Record<number, string> = {
    7: '🎯',
    30: '🏆',
    100: '💎',
    365: '👑',
  };

  const emoji = emojis[milestone] || '⭐';
  const message = `${emoji} Huge milestone! ${milestone} days of "${habitName}"! ${emoji}\n\nBuilding lasting habits one day at a time with DailyFlow. #HabitGoals #Consistency`;

  return await shareProgress({
    title: 'Share Your Milestone!',
    message,
  });
};

// Share app recommendation
export const shareAppRecommendation = async (): Promise<boolean> => {
  const message = `I'm loving DailyFlow for tracking my daily habits! 🌱\n\nIt helps me stay consistent and build better routines. Check it out! #DailyFlow #HabitTracker`;

  // In production, add app store links
  const appStoreUrl = Platform.OS === 'ios'
    ? 'https://apps.apple.com/app/dailyflow'
    : 'https://play.google.com/store/apps/details?id=com.dailyflow';

  return await shareProgress({
    title: 'Share DailyFlow!',
    message,
    url: appStoreUrl,
  });
};

// Generate shareable image (for Instagram, etc.)
export const generateShareableImage = async (
  viewRef: any,
  habitData: any
): Promise<string | null> => {
  try {
    // Capture the view as an image
    const uri = await captureRef(viewRef, {
      format: 'png',
      quality: 1.0,
    });

    return uri;
  } catch (error) {
    console.error('Error generating shareable image:', error);
    return null;
  }
};

// Share image to social media
export const shareImage = async (imageUri: string, message: string): Promise<boolean> => {
  try {
    await Sharing.shareAsync(imageUri, {
      mimeType: 'image/png',
      dialogTitle: message,
    });
    return true;
  } catch (error) {
    console.error('Error sharing image:', error);
    return false;
  }
};

// Create shareable progress card data
export interface ProgressCardData {
  totalStreak: number;
  topHabits: Array<{ name: string; emoji: string; streak: number }>;
  weeklyCompletion: number;
  userName: string;
}

export const createProgressCardMessage = (data: ProgressCardData): string => {
  const { totalStreak, topHabits, weeklyCompletion, userName } = data;

  let message = `📊 ${userName}'s Weekly Progress\n\n`;
  message += `🔥 Total Streak: ${totalStreak} days\n`;
  message += `✅ Weekly Completion: ${weeklyCompletion}%\n\n`;
  message += `Top Habits:\n`;

  topHabits.slice(0, 3).forEach((habit, index) => {
    message += `${habit.emoji} ${habit.name}: ${habit.streak} days\n`;
  });

  message += `\nBuilding better habits with #DailyFlow`;

  return message;
};
