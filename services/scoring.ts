
import { ResumeData } from '../types';

export const ACTION_VERBS = ['built', 'led', 'designed', 'developed', 'implemented', 'improved', 'managed', 'created', 'optimized', 'automated', 'transformed', 'delivered', 'designed', 'coordinated', 'mentored', 'scaled'];

export interface ScoreSuggestion {
  text: string;
  points: number;
}

export interface ScoreResult {
  score: number;
  suggestions: ScoreSuggestion[];
  category: 'Red' | 'Amber' | 'Green';
  label: string;
  color: string;
}

export const calculateATSScore = (data: ResumeData): ScoreResult => {
  let score = 0;
  const suggestions: ScoreSuggestion[] = [];

  // 1. Name (+10)
  if (data.personalInfo.name.trim()) {
    score += 10;
  } else {
    suggestions.push({ text: "Add your full name", points: 10 });
  }

  // 2. Email (+10)
  if (data.personalInfo.email.trim()) {
    score += 10;
  } else {
    suggestions.push({ text: "Include a professional email address", points: 10 });
  }

  // 3. Summary > 50 chars (+10)
  if (data.summary.trim().length > 50) {
    score += 10;
  } else {
    suggestions.push({ text: "Expand professional summary (min 50 chars)", points: 10 });
  }

  // 4. Experience with content (+15)
  if (data.experience.length > 0 && data.experience.some(e => e.description.trim().length > 20)) {
    score += 15;
  } else {
    suggestions.push({ text: "Add detailed work experience with descriptions", points: 15 });
  }

  // 5. Education (+10)
  if (data.education.length > 0) {
    score += 10;
  } else {
    suggestions.push({ text: "List your educational background", points: 10 });
  }

  // 6. Skills >= 5 (+10)
  const totalSkills = (data.skills.technical?.length || 0) + 
                      (data.skills.soft?.length || 0) + 
                      (data.skills.tools?.length || 0);
  if (totalSkills >= 5) {
    score += 10;
  } else {
    suggestions.push({ text: "List at least 5 core skills", points: 10 });
  }

  // 7. Projects (+10)
  if (data.projects.length > 0) {
    score += 10;
  } else {
    suggestions.push({ text: "Showcase at least one technical project", points: 10 });
  }

  // 8. Phone (+5)
  if (data.personalInfo.phone?.trim()) {
    score += 5;
  } else {
    suggestions.push({ text: "Add a contact phone number", points: 5 });
  }

  // 9. LinkedIn (+5)
  if (data.links.linkedin?.trim()) {
    score += 5;
  } else {
    suggestions.push({ text: "Include your LinkedIn profile", points: 5 });
  }

  // 10. GitHub (+5)
  if (data.links.github?.trim()) {
    score += 5;
  } else {
    suggestions.push({ text: "Link your GitHub portfolio", points: 5 });
  }

  // 11. Action Verbs in Summary (+10)
  const hasActionVerb = ACTION_VERBS.some(v => data.summary.toLowerCase().includes(v));
  if (hasActionVerb) {
    score += 10;
  } else {
    suggestions.push({ text: "Use action verbs like 'led' or 'built' in summary", points: 10 });
  }

  // Determine Category
  let category: 'Red' | 'Amber' | 'Green' = 'Red';
  let label = 'Needs Work';
  let color = '#ef4444'; // Red-500

  if (score > 70) {
    category = 'Green';
    label = 'Strong Resume';
    color = '#22c55e'; // Green-500
  } else if (score > 40) {
    category = 'Amber';
    label = 'Getting There';
    color = '#f59e0b'; // Amber-500
  }

  return { score, suggestions, category, label, color };
};
