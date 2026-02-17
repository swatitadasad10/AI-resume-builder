
import { BuildState, ResumeData, TemplateType } from '../types';

const BUILD_STORAGE_KEY = 'rb_build_system_state';
const RESUME_STORAGE_KEY = 'rb_resume_data';

export const saveState = (state: BuildState) => {
  localStorage.setItem(BUILD_STORAGE_KEY, JSON.stringify(state));
};

export const loadState = (): BuildState => {
  const saved = localStorage.getItem(BUILD_STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        checklist: parsed.checklist || [],
      };
    } catch (e) {
      console.error('Failed to parse saved state', e);
    }
  }
  return {
    currentStep: 1,
    artifacts: {},
    completedSteps: [],
    checklist: [],
  };
};

export const saveResumeData = (data: ResumeData) => {
  localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(data));
};

export const loadResumeData = (initialState: ResumeData): ResumeData => {
  const saved = localStorage.getItem(RESUME_STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved resume data', e);
    }
  }
  return initialState;
};

export const clearState = () => {
  localStorage.removeItem(BUILD_STORAGE_KEY);
  localStorage.removeItem(RESUME_STORAGE_KEY);
};
