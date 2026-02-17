
import { StepDefinition } from './types';

export const STEPS: StepDefinition[] = [
  {
    id: '01-problem',
    number: 1,
    path: '/rb/01-problem',
    title: 'Problem Definition',
    context: 'Understanding the pain points of modern job seekers.',
    description: 'Define the core problem: Why do people need an AI Resume Builder? Focus on ATS compatibility, personalization, and time efficiency.',
    lovablePrompt: 'Create a problem definition dashboard. It should list 5 key pain points for job seekers using traditional resumes and how an AI-driven approach solves them.',
    artifactPlaceholder: 'Paste your problem definition summary or link to documentation here...'
  },
  {
    id: '02-market',
    number: 2,
    path: '/rb/02-market',
    title: 'Market Analysis',
    context: 'Analyzing competitors and target audience.',
    description: 'Research existing solutions like Rezi, Resume.io, and Canva. Identify our Unique Selling Proposition (USP).',
    lovablePrompt: 'Design a competitive landscape matrix comparing 3 major resume builders against our proposed AI Resume Builder features.',
    artifactPlaceholder: 'Upload or paste your market research notes...'
  },
  {
    id: '03-architecture',
    number: 3,
    path: '/rb/03-architecture',
    title: 'System Architecture',
    context: 'High-level technical stack and data flow.',
    description: 'Determine the stack: React, Tailwind, Gemini API, and storage solution. Map the data flow from user input to PDF output.',
    lovablePrompt: 'Create a visual architecture diagram component showing the connection between the Frontend, Gemini AI Service, and PDF Generation Engine.',
    artifactPlaceholder: 'Paste your architectural diagram (mermaid code or image link)...'
  },
  {
    id: '04-hld',
    number: 4,
    path: '/rb/04-hld',
    title: 'High-Level Design',
    context: 'User flow and core components.',
    description: 'Design the main modules: Auth, Resume Form, AI Optimizer, Template Engine, and Previewer.',
    lovablePrompt: 'Build a wireframe UI for the main application dashboard showing the "Create New Resume" flow and "Recent Resumes" list.',
    artifactPlaceholder: 'Enter your HLD documentation or flow chart link...'
  },
  {
    id: '05-lld',
    number: 5,
    path: '/rb/05-lld',
    title: 'Low-Level Design',
    context: 'Database schema and API contracts.',
    description: 'Define the JSON schema for a resume and the Gemini prompt structures for different optimization tasks.',
    lovablePrompt: 'Implement a JSON schema validator UI where I can paste a resume JSON and see if it conforms to our standard ResumeType interface.',
    artifactPlaceholder: 'Paste your TypeScript interfaces or JSON schema here...'
  },
  {
    id: '06-build',
    number: 6,
    path: '/rb/06-build',
    title: 'The Build Phase',
    context: 'Executing the core functionality.',
    description: 'Implement the Resume Builder engine. Focus on the integration with Gemini and real-time preview.',
    lovablePrompt: 'Create the core Resume Builder UI: a split-screen interface with a form on the left and a live preview on the right.',
    artifactPlaceholder: 'Provide the Lovable draft link or code snippet for the core builder...'
  },
  {
    id: '07-test',
    number: 7,
    path: '/rb/07-test',
    title: 'Testing & QA',
    context: 'Ensuring quality and performance.',
    description: 'Verify ATS readability, mobile responsiveness, and AI content quality.',
    lovablePrompt: 'Build a "Test Suite" page that simulates 5 different resume inputs and displays the AI-optimized results side-by-side.',
    artifactPlaceholder: 'Enter your test report or list of identified bugs...'
  },
  {
    id: '08-ship',
    number: 8,
    path: '/rb/08-ship',
    title: 'Final Shipping',
    context: 'Deployment and production readiness.',
    description: 'Finalize branding, clean up code, and deploy the application to a production environment.',
    lovablePrompt: 'Design a beautiful landing page for the AI Resume Builder with a clear CTA to "Start Building".',
    artifactPlaceholder: 'Final deployment URL or production-ready status summary...'
  }
];
