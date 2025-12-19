
export interface CareerAssessment {
  careerPath: string;
  confidence: number;
  skillsNeeded: string[];
  description: string;
}

export interface SkillNode {
  name: string;
  level: number;
  fullMark: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  linkedInConnected: boolean;
  skills: string[];
}

export enum AppView {
  AUTH = 'auth',
  LANDING = 'landing',
  DASHBOARD = 'dashboard',
  CHAT = 'chat',
  INTERVIEW = 'interview',
  RESUME = 'resume',
  SOCIAL_SYNC = 'social_sync'
}
