
export interface StepDefinition {
  id: string;
  number: number;
  path: string;
  title: string;
  context: string;
  description: string;
  lovablePrompt: string;
  artifactPlaceholder: string;
}

export interface BuildState {
  currentStep: number;
  artifacts: Record<string, string>;
  completedSteps: string[];
  checklist: string[]; // Added to track manual testing items
  lovableLink?: string;
  githubLink?: string;
  deployLink?: string;
}

export type StepStatus = 'locked' | 'current' | 'completed';

// Resume Types
export type TemplateType = 'classic' | 'modern' | 'minimal';

export interface EducationEntry {
  school: string;
  degree: string;
  year: string;
  location: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface ProjectEntry {
  name: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategories {
  technical: string[];
  soft: string[];
  tools: string[];
}

export interface ResumeData {
  template: TemplateType;
  accentColor: string;
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
  };
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillCategories;
  links: {
    github: string;
    linkedin: string;
  };
}
