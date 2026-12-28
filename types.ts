export type ProjectCategory = 'Open Source' | 'AI & ML' | 'Full Stack';

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  features: string[];
  image: string;
  category?: ProjectCategory;
  context?: string;
  featured?: boolean;
  github?: string;
  demo?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description?: string;
  logo?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string;
}

export interface Achievement {
  title: string;
  description: string;
  year: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  link?: string;
}

export interface Patent {
  id: string;
  title: string;
  description: string;
  status: string;
  impact: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  venue: string;
  status: string;
  description: string;
  methods: string[];
  application: string;
  link?: string;
}
