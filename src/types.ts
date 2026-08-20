export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Full-Stack' | 'Frontend' | 'Backend & API' | 'Cloud & Systems';
  technologies: string[];
  features: string[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  architectureDetails?: string;
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
}

export interface SkillCategory {
  name: string;
  iconName: string;
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  years: number;
  highlight: string;
  iconName?: string;
  popular?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  year: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
  keyAchievements: string[];
  technologies: string[];
}

export interface AkashProfile {
  name: string;
  role: string;
  age: number;
  yearsOfExperience: number;
  email: string;
  location: string;
  status: string;
  bioHeadline: string;
  fullBio: string[];
  github: string;
  linkedin: string;
  twitter: string;
  stats: {
    label: string;
    value: string;
    sublabel: string;
  }[];
}
