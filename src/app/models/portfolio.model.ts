export interface ProfileInfo {
  name: string;
  role: string;
  company: string;
  location: string;
  bio: string;
  photoUrl: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ExperienceSection {
  title: string;
  bullets: string[];
  stack: string[];
}

export interface WorkExperience {
  company: string;
  location: string;
  role: string;
  period: string;
  projects: ExperienceSection[];
}

export type ProjectCategory = "all" | "fullstack" | "automation" | "ai";

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  category: Exclude<ProjectCategory, "all">;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  score: string;
  coursework?: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}
