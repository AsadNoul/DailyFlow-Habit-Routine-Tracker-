export interface HabitSuggestion {
  name: string;
  emoji: string;
  description: string;
  category: string;
}

export const generateHabits = async (goal: string): Promise<HabitSuggestion[]> => {
  // Placeholder AI function - returns mock suggestions
  // In production, this would call an AI API like OpenAI or Claude

  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call

  const suggestions: Record<string, HabitSuggestion[]> = {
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

  // Simple keyword matching
  const lowerGoal = goal.toLowerCase();

  if (lowerGoal.includes('health') || lowerGoal.includes('wellness')) {
    return suggestions.health;
  }
  if (lowerGoal.includes('product') || lowerGoal.includes('work') || lowerGoal.includes('focus')) {
    return suggestions.productivity;
  }
  if (lowerGoal.includes('mind') || lowerGoal.includes('peace') || lowerGoal.includes('calm')) {
    return suggestions.mindfulness;
  }
  if (lowerGoal.includes('fit') || lowerGoal.includes('exercise') || lowerGoal.includes('gym')) {
    return suggestions.fitness;
  }

  // Default: return a mix
  return [
    suggestions.health[0],
    suggestions.productivity[0],
    suggestions.mindfulness[0],
    suggestions.fitness[0],
  ];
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
  ];

  return quotes[Math.floor(Math.random() * quotes.length)];
};
