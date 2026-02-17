
import React, { useState, useEffect } from 'react';
import { loadResumeData, saveResumeData } from '../services/storage';
import { ResumeData, TemplateType } from '../types';
import ResumeRenderer from '../components/ResumeRenderer';
import { calculateATSScore } from '../services/scoring';

const INITIAL_STATE: ResumeData = {
  template: 'modern',
  accentColor: 'hsl(168, 60%, 40%)',
  personalInfo: { name: '', email: '', phone: '', location: '' },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: {
    technical: [],
    soft: [],
    tools: []
  },
  links: { github: '', linkedin: '' }
};

const Preview: React.FC = () => {
  const [data, setData] = useState<ResumeData>(() => loadResumeData(INITIAL_STATE));
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    saveResumeData(data);
  }, [data]);

  const stats = calculateATSScore(data);

  const handlePrint = () => {
    window.print();
  };

  const copyAsText = () => {
    const technicalSkills = data.skills.technical.join(', ');
    const softSkills = data.skills.soft.join(', ');
    const toolsSkills = data.skills.tools.join(', ');

    const text = `
${data.personalInfo.name.toUpperCase()}
${data.personalInfo.location} | ${data.personalInfo.email} | ${data.personalInfo.phone}

PROFILE
${data.summary}

EXPERIENCE
${data.experience.map(exp => `
${exp.role} @ ${exp.company} (${exp.duration})
${exp.description}
`).join('\n')}

PROJECTS
${data.projects.map(proj => `
${proj.name} (${proj.tech.join(', ')})
${proj.description}
`).join('\n')}

EDUCATION
${data.education.map(edu => `${edu.school} - ${edu.degree} (${edu.year})`).join('\n')}

SKILLS
Technical: ${technicalSkills}
Soft Skills: ${softSkills}
Tools: ${toolsSkills}

LINKS
GitHub: ${data.links.github}
LinkedIn: ${data.links.linkedin}
    `.trim();

    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  // Circular Progress Constants
  const size = 120;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (stats.score / 100) * circumference;

  return (
    <div className="min-h-screen bg-zinc-100 flex flex-col items-center py-12 px-6">
      <div className="max-w-[850px] w-full flex flex-col gap-6 mb-8 no-print">
        
        {/* ATS Score Section */}
        <div className="w-full bg-white border border-zinc-200 p-8 rounded-2xl shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="relative flex items-center justify-center">
            <svg width={size} height={size} className="transform -rotate-90">
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="#f3f4f6"
                strokeWidth={strokeWidth}
                fill="transparent"
              />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={stats.color}
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={circumference}
                style={{ strokeDashoffset: offset, transition: 'stroke-dashoffset 0.5s ease' }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black leading-none">{stats.score}</span>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Score</span>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <h3 className="text-lg font-bold text-zinc-900">{stats.label}</h3>
              <p className="text-sm text-zinc-500">Your resume is {stats.score}% optimized for ATS filters.</p>
            </div>
            
            {stats.suggestions.length > 0 && (
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Improvement Tips</p>
                <div className="flex flex-wrap gap-2">
                  {stats.suggestions.slice(0, 3).map((s, i) => (
                    <div key={i} className="bg-zinc-50 border border-zinc-100 px-3 py-1.5 rounded-lg flex items-center gap-2">
                      <span className="text-blue-500 font-bold text-[10px]">+{s.points}</span>
                      <span className="text-xs text-zinc-600">{s.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-2 p-1 bg-white rounded-lg shadow-sm border border-zinc-200 template-selector">
            {(['classic', 'modern', 'minimal'] as TemplateType[]).map((t) => (
              <button
                key={t}
                onClick={() => setData({ ...data, template: t })}
                className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded transition-all ${
                  data.template === t ? 'bg-black text-white' : 'text-zinc-400 hover:text-black'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button 
              onClick={copyAsText}
              className="bg-white border border-zinc-200 text-black px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all flex items-center gap-2"
            >
              {copySuccess ? 'COPIED!' : 'Copy to Text'}
            </button>
            <button 
              onClick={handlePrint}
              className="bg-black text-white px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl"
            >
              Print / Save as PDF
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[850px] w-full print:m-0">
        <ResumeRenderer data={data} />
      </div>

      <div className="mt-12 text-center opacity-20 no-print">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">KodNest Build System v3.0</p>
      </div>
    </div>
  );
};

export default Preview;
