export interface ContentItem {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'article' | 'exercise';
  url: string;
  description: string;
  duration?: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  content: ContentItem[];
}

export const CONTENT_CATEGORIES: Category[] = [
  {
    id: 'anxiety',
    name: 'Anxiety Relief',
    icon: '🧘',
    color: 'bg-purple-100 text-purple-800',
    description: 'Calming techniques and exercises for anxiety management',
    content: [
      {
        id: 'anxiety-1',
        title: '4-7-8 Breathing Exercise',
        type: 'video',
        url: 'https://www.youtube.com/embed/inpok4MKVLM',
        description: 'Learn the 4-7-8 breathing technique to reduce anxiety',
        duration: '5 min',
        category: 'anxiety'
      },
      {
        id: 'anxiety-2',
        title: 'Progressive Muscle Relaxation',
        type: 'video',
        url: 'https://www.youtube.com/embed/UItWltVZZmE',
        description: 'Step-by-step muscle relaxation for anxiety relief',
        duration: '10 min',
        category: 'anxiety'
      },
      {
        id: 'anxiety-3',
        title: 'Grounding Techniques',
        type: 'article',
        url: '#',
        description: '5-4-3-2-1 grounding method for panic attacks',
        duration: '3 min',
        category: 'anxiety'
      }
    ]
  },
  {
    id: 'depression',
    name: 'Depression Support',
    icon: '🌅',
    color: 'bg-blue-100 text-blue-800',
    description: 'Activities and resources to help with depression',
    content: [
      {
        id: 'depression-1',
        title: 'Morning Energy Boost',
        type: 'video',
        url: 'https://www.youtube.com/embed/v7AYKMP6rOE',
        description: 'Gentle morning routine to start your day positively',
        duration: '15 min',
        category: 'depression'
      },
      {
        id: 'depression-2',
        title: 'Gratitude Journaling',
        type: 'article',
        url: '#',
        description: 'How to start a gratitude practice',
        duration: '5 min',
        category: 'depression'
      },
      {
        id: 'depression-3',
        title: 'Uplifting Music',
        type: 'audio',
        url: 'https://www.youtube.com/embed/2OEL4P1Rz04',
        description: 'Soothing music to lift your mood',
        duration: '30 min',
        category: 'depression'
      }
    ]
  },
  {
    id: 'stress',
    name: 'Stress Management',
    icon: '🌿',
    color: 'bg-green-100 text-green-800',
    description: 'Techniques to manage and reduce stress',
    content: [
      {
        id: 'stress-1',
        title: 'Quick Stress Relief',
        type: 'video',
        url: 'https://www.youtube.com/embed/inpok4MKVLM',
        description: 'Fast techniques to reduce stress in minutes',
        duration: '8 min',
        category: 'stress'
      },
      {
        id: 'stress-2',
        title: 'Nature Sounds',
        type: 'audio',
        url: 'https://www.youtube.com/embed/2OEL4P1Rz04',
        description: 'Relaxing nature sounds for stress relief',
        duration: '45 min',
        category: 'stress'
      },
      {
        id: 'stress-3',
        title: 'Time Management Tips',
        type: 'article',
        url: '#',
        description: 'Effective strategies to reduce work stress',
        duration: '10 min',
        category: 'stress'
      }
    ]
  },
  {
    id: 'sleep',
    name: 'Sleep & Insomnia',
    icon: '🌙',
    color: 'bg-indigo-100 text-indigo-800',
    description: 'Resources for better sleep and insomnia relief',
    content: [
      {
        id: 'sleep-1',
        title: 'Sleep Meditation',
        type: 'video',
        url: 'https://www.youtube.com/embed/inpok4MKVLM',
        description: 'Guided meditation to help you fall asleep',
        duration: '20 min',
        category: 'sleep'
      },
      {
        id: 'sleep-2',
        title: 'Sleep Stories',
        type: 'audio',
        url: 'https://www.youtube.com/embed/2OEL4P1Rz04',
        description: 'Calming bedtime stories for adults',
        duration: '30 min',
        category: 'sleep'
      },
      {
        id: 'sleep-3',
        title: 'Sleep Hygiene Guide',
        type: 'article',
        url: '#',
        description: 'Tips for creating the perfect sleep environment',
        duration: '7 min',
        category: 'sleep'
      }
    ]
  },
  {
    id: 'mindfulness',
    name: 'Mindfulness',
    icon: '🧘‍♀️',
    color: 'bg-pink-100 text-pink-800',
    description: 'Mindfulness practices and meditation',
    content: [
      {
        id: 'mindfulness-1',
        title: 'Mindful Breathing',
        type: 'video',
        url: 'https://www.youtube.com/embed/inpok4MKVLM',
        description: 'Basic mindfulness breathing exercise',
        duration: '10 min',
        category: 'mindfulness'
      },
      {
        id: 'mindfulness-2',
        title: 'Body Scan Meditation',
        type: 'video',
        url: 'https://www.youtube.com/embed/v7AYKMP6rOE',
        description: 'Full body scan for deep relaxation',
        duration: '25 min',
        category: 'mindfulness'
      },
      {
        id: 'mindfulness-3',
        title: 'Walking Meditation',
        type: 'article',
        url: '#',
        description: 'How to practice mindfulness while walking',
        duration: '15 min',
        category: 'mindfulness'
      }
    ]
  }
];

export const getContentByCategory = (categoryId: string): ContentItem[] => {
  const category = CONTENT_CATEGORIES.find(cat => cat.id === categoryId);
  return category ? category.content : [];
};

export const getCategoryById = (categoryId: string): Category | undefined => {
  return CONTENT_CATEGORIES.find(cat => cat.id === categoryId);
};
