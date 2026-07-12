export type EnglishLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface Program {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  duration: string;
  requiredLevel: string;
  format: string;
  priceBase: number;
  badge: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  source: 'facebook' | 'google' | 'linkedin' | 'direct';
  date: string;
  content: string;
  rating: number;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LMSLesson {
  id: string;
  title: string;
  duration: string;
  level: EnglishLevel;
  category: 'Grammar' | 'Vocabulary' | 'Speaking' | 'Business' | 'Listening';
  videoUrl: string;
  description: string;
  isUnlocked: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  currentLevel: EnglishLevel;
  estimatedLevel: EnglishLevel;
  objective: string;
  selectedProgramId: string;
  selectedFormula: 'starter' | 'pro' | 'premium' | 'enterprise';
}
