export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  featured?: boolean;
  type: 'web-api-angular' | 'mvc' | 'desktop';
  features: string[];
  architecture?: string[];
  responsibilities?: string[];
  gradientBg: string;
}

export interface SkillCategory {
  title: string;
  subtitle?: string;
  skills: string[];
  icon: string;
}

export interface TechBadge {
  name: string;
  category: 'Backend' | 'Frontend' | 'Database' | 'Tools & Concepts';
  icon: string;
  highlight?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  responsibilities: string[];
  highlights: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  cgpa: string;
}
