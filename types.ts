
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

export enum AppView {
  LANDING = 'landing',
  DASHBOARD = 'dashboard',
  CHAT = 'chat',
  INTERVIEW = 'interview',
  RESUME = 'resume'
}
