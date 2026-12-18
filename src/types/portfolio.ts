export interface LocalizedString {
  th: string;
  en: string;
}

export interface LocalizedArray {
  th: string[];
  en: string[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: LocalizedString;
  badge: LocalizedString;
  category: string;
  period: string;
  role: LocalizedString;
  summary: LocalizedString;
  problem: LocalizedString;
  solution: LocalizedString;
  architectureHighlights: LocalizedArray;
  metrics: { label: LocalizedString; value: string; detail?: LocalizedString }[];
  tags: string[];
  logoUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  features: {
    title: LocalizedString;
    description: LocalizedString;
    iconName: string;
  }[];
}

export interface SkillCategory {
  title: LocalizedString;
  description: LocalizedString;
  icon: string;
  skills: {
    name: string;
    highlight?: boolean;
    note?: LocalizedString;
  }[];
}

export interface ProfileInfo {
  name: string;
  title: LocalizedString;
  tagline: LocalizedString;
  bio: LocalizedString;
  location: LocalizedString;
  availability: LocalizedString;
  github: string;
  linkedin: string;
  email: string;
}
