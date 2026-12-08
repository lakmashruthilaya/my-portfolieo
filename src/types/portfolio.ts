export type SkillCategoryId =
  | "programming"
  | "database"
  | "warehouse"
  | "visualization"
  | "tools";

export interface SkillItem {
  name: string;
  level: string;
  iconName: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  accent: "emerald" | "purple";
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  isPlaceholder?: boolean;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export type ProjectCategory =
  | "All"
  | "Data Warehouse"
  | "BI & Analytics"
  | "Sample Template";

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  highlights: string[];
  technologies: string[];
  thumbnail: string;
  githubUrl: string;
  liveUrl: string;
  isPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  stream?: string;
  year: string;
  score: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  skills: string[];
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  detail: string;
  accent: "emerald" | "purple";
}

export interface PersonalInfo {
  name: string;
  initials: string;
  headline: string;
  roles: string[];
  summary: string;
  aboutIntro: string;
  aboutHighlights: {
    title: string;
    description: string;
    iconName: string;
  }[];
  email: string;
  phone: string;
  location: string;
  availabilityText: string;
  profileImage: string;
  resumePdfPath: string;
  githubUrl: string;
  githubUsername: string;
  linkedinUrl: string;
}
