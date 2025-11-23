import OpenAI from 'openai';
import { ENV } from '../config/env';

export interface HabitSuggestion {
  name: string;
  emoji: string;
  description: string;
  category: string;
}

// Initialize OpenAI client if API key is available
let openai: OpenAI | null = null;
if (ENV.OPENAI_API_KEY && ENV.ENABLE_AI_FEATURES) {
  openai = new OpenAI({
    apiKey: ENV.OPENAI_API_KEY,
  });
}

// Mock suggestions as fallback
const mockSuggestions: Record<string, HabitSuggestion[]> = {
  health: [
    { name: 'Drink Water', emoji: '💧', description: 'Stay hydrated throughout the day', category: 'Health' },
    { name: 'Walk 10k Steps', emoji: '🚶', description: 'Get your daily steps in', category: 'Fitness' },
    { name: 'Eat Vegetables', emoji: '🥗', description: 'Include greens in every meal', category: 'Nutrition' },
  ],
  productivity: [
    { name: 'Deep Work Session', emoji: '🎯', description: 'Focus for 90 minutes', category: 'Productivity' },
    { name: 'Plan Tomorrow', emoji: '📝', description: 'Set 3 priorities for tomorrow', category: 'Planning' },
    { name: 'Inbox Zero', emoji: '📧', description: 'Clear your email inbox', category: 'Organization' },
  ],
  mindfulness: [
    { name: 'Meditate', emoji: '🧘', description: 'Practice mindfulness for 10 minutes', category: 'Mindfulness' },
    { name: 'Gratitude Journal', emoji: '🙏', description: 'Write 3 things you\'re grateful for', category: 'Journaling' },
    { name: 'Deep Breathing', emoji: '🌬️', description: 'Take 5 deep breaths', category: 'Mindfulness' },
  ],
  fitness: [
    { name: 'Morning Workout', emoji: '💪', description: 'Exercise for 30 minutes', category: 'Fitness' },
    { name: 'Stretch', emoji: '🤸', description: 'Full body stretching routine', category: 'Flexibility' },
    { name: 'Sleep Early', emoji: '🌙', description: 'Go to bed by 10 PM', category: 'Recovery' },
  ],
};

const getMockSuggestions = (goal: string): HabitSuggestion[] => {
  const lowerGoal = goal.toLowerCase();

  if (lowerGoal.includes('health') || lowerGoal.includes('wellness')) {
    return mockSuggestions.health;
  }
  if (lowerGoal.includes('product') || lowerGoal.includes('work') || lowerGoal.includes('focus')) {
    return mockSuggestions.productivity;
  }
  if (lowerGoal.includes('mind') || lowerGoal.includes('peace') || lowerGoal.includes('calm')) {
    return mockSuggestions.mindfulness;
  }
  if (lowerGoal.includes('fit') || lowerGoal.includes('exercise') || lowerGoal.includes('gym')) {
    return mockSuggestions.fitness;
  }

  // Default: return a mix
  return [
    mockSuggestions.health[0],
    mockSuggestions.productivity[0],
    mockSuggestions.mindfulness[0],
    mockSuggestions.fitness[0],
  ];
};

const parseAIResponse = (response: string): HabitSuggestion[] => {
  try {
    const parsed = JSON.parse(response);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map(item => ({
        name: item.name || '',
        emoji: item.emoji || '✨',
        description: item.description || '',
        category: item.category || 'General',
      }));
    }
  } catch (error) {
    console.error('Error parsing AI response:', error);
  }
  return [];
};

export const generateHabits = async (goal: string): Promise<HabitSuggestion[]> => {
  // Use OpenAI if configured
  if (openai) {
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are a helpful habit coach. Generate 4 personalized habit suggestions based on the user's goal.
            Return ONLY a JSON array with this exact structure:
            [
              {
                "name": "Habit name (max 30 chars)",
                "emoji": "single emoji",
                "description": "Brief description (max 60 chars)",
                "category": "Category name"
              }
            ]
            Make suggestions specific, actionable, and realistic.`,
          },
          {
            role: 'user',
            content: `Generate 4 habit suggestions for this goal: "${goal}"`,
          },
        ],
        temperature: 0.8,
        max_tokens: 500,
      });

      const responseContent = completion.choices[0]?.message?.content;
      if (responseContent) {
        const suggestions = parseAIResponse(responseContent);
        if (suggestions.length > 0) {
          return suggestions;
        }
      }
    } catch (error) {
      console.error('OpenAI API error:', error);
      // Fall through to mock data
    }
  }

  // Fallback to mock suggestions
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
  return getMockSuggestions(goal);
};

export const getMotivationalQuote = (): string => {
  const quotes = [
    'Small daily improvements are the key to staggering long-term results.',
    'You don\'t have to be perfect to be amazing.',
    'The secret of getting ahead is getting started.',
    'Success is the sum of small efforts repeated day in and day out.',
    'A year from now you may wish you had started today.',
    'The only bad workout is the one that didn\'t happen.',
    'Progress, not perfection.',
    'Every accomplishment starts with the decision to try.',
    'Discipline is choosing between what you want now and what you want most.',
    'The best time to plant a tree was 20 years ago. The second best time is now.',
  ];

  return quotes[Math.floor(Math.random() * quotes.length)];
};

// AI-powered personalized insights (Premium feature)
export const generatePersonalizedInsight = async (habits: any[]): Promise<string> => {
  if (!openai) {
    return 'You\'re building great momentum! Keep up the consistency.';
  }

  try {
    const habitSummary = habits.map(h => `${h.name}: ${h.streak} day streak`).join(', ');

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a supportive habit coach. Provide a brief, encouraging insight (max 100 chars) based on the user\'s habit progress.',
        },
        {
          role: 'user',
          content: `User's habits: ${habitSummary}. Give a personalized insight.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 100,
    });

    return completion.choices[0]?.message?.content || 'Keep building those habits!';
  } catch (error) {
    console.error('Error generating insight:', error);
    return 'You\'re making great progress! Stay consistent.';
  }
};
