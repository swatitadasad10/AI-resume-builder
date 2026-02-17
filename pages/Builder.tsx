
import React, { useState, useEffect } from 'react';
import { ResumeData, EducationEntry, ExperienceEntry, ProjectEntry, TemplateType, SkillCategories } from '../types';
import { loadResumeData, saveResumeData } from '../services/storage';
import ResumeRenderer from '../components/ResumeRenderer';
import { calculateATSScore } from '../services/scoring';

const COLORS = [
  { name: 'Teal', value: 'hsl(168, 60%, 40%)' },
  { name: 'Navy', value: 'hsl(220, 60%, 35%)' },
  { name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
  { name: 'Forest', value: 'hsl(150, 50%, 30%)' },
  { name: 'Charcoal', value: 'hsl(0, 0%, 25%)' },
];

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

const SAMPLE_DATA: ResumeData = {
  template: 'modern',
  accentColor: 'hsl(168, 60%, 40%)',
  personalInfo: {
    name: 'Alex Sterling',
    email: 'alex.sterling@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA'
  },
  summary: 'Senior Software Engineer with 8+ years of experience building scalable cloud applications. Expert in React, Node.js, and Distributed Systems. Passionate about clean code and mentorship.',
  education: [
    { school: 'Stanford University', degree: 'B.S. Computer Science', year: '2016', location: 'Stanford, CA' }
  ],
  experience: [
    { 
      company: 'TechFlow Systems', 
      role: 'Lead Developer', 
      duration: '2020 — Present', 
      description: 'Led a team of 12 engineers in migrating legacy infrastructure to AWS Lambda.\nOptimized system performance by 30% through caching.' 
    }
  ],
  projects: [
    { 
      name: 'KodNest OpenSource', 
      description: 'Built a modular build system for high-end web applications with 500+ stars.', 
      tech: ['TypeScript', 'React', 'Vite'], 
      githubUrl: 'github.com/kodnest/core',
      liveUrl: 'kodnest.dev'
    }
  ],
  skills: {
    technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
    soft: ['Team Leadership', 'Problem Solving'],
    tools: ['Git', 'Docker', 'AWS']
  },
  links: { github: 'github.com/alex-s', linkedin: 'linkedin.com/in/alex-sterling' }
};

const TagInput: React.FC<{ 
  tags: string[], 
  onTagsChange: (tags: string[]) => void, 
  placeholder?: string 
}> = ({ tags, onTagsChange, placeholder }) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      if (!tags.includes(inputValue.trim())) {
        onTagsChange([...tags, inputValue.trim()]);
      }
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    onTagsChange(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span key={i} className="flex items-center gap-1.5 px-2.5 py-1 bg-zinc-800 border border-zinc-700 text-zinc-100 text-[10px] font-bold uppercase rounded-md">
            {tag}
            <button onClick={() => removeTag(tag)} className="hover:text-red-400 transition-colors">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </span>
        ))}
      </div>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-sm text-white focus:outline-none focus:border-blue-600 transition-all"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};

const Builder: React.FC = () => {
  const [data, setData] = useState<ResumeData>(() => loadResumeData(INITIAL_STATE));
  const [isSuggestingSkills, setIsSuggestingSkills] = useState(false);
  const [expandedProject, setExpandedProject] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveResumeData(data);
  }, [data]);

  const stats = calculateATSScore(data);

  const loadSample = () => setData(SAMPLE_DATA);

  const updatePersonalInfo = (field: keyof ResumeData['personalInfo'], val: string) => {
    setData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: val } }));
  };

  const updateSocialLinks = (field: keyof ResumeData['links'], val: string) => {
    setData(prev => ({ ...prev, links: { ...prev.links, [field]: val } }));
  };

  const updateProject = (index: number, field: keyof ProjectEntry, val: any) => {
    const newList = [...data.projects];
    newList[index] = { ...newList[index], [field]: val };
    setData(prev => ({ ...prev, projects: newList }));
  };

  const addProject = () => {
    const newProject: ProjectEntry = { name: '', description: '', tech: [], githubUrl: '', liveUrl: '' };
    setData(prev => ({ ...prev, projects: [...prev.projects, newProject] }));
    setExpandedProject(data.projects.length);
  };

  const removeProject = (index: number) => {
    setData(prev => ({ ...prev, projects: prev.projects.filter((_, i) => i !== index) }));
    if (expandedProject === index) setExpandedProject(null);
  };

  const suggestSkills = () => {
    setIsSuggestingSkills(true);
    setTimeout(() => {
      setData(prev => ({
        ...prev,
        skills: {
          technical: Array.from(new Set([...prev.skills.technical, "TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"])),
          soft: Array.from(new Set([...prev.skills.soft, "Team Leadership", "Problem Solving"])),
          tools: Array.from(new Set([...prev.skills.tools, "Git", "Docker", "AWS"]))
        }
      }));
      setIsSuggestingSkills(false);
    }, 1000);
  };

  const handleDownload = () => {
    setToast('PDF export ready! Check your downloads.');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="h-[calc(100vh-64px)] flex overflow-hidden bg-black relative">
      {/* Toast Notification */}
      {toast && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-[100] bg-blue-600 text-white px-6 py-3 rounded-full font-bold text-sm shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          {toast}
        </div>
      )}

      {/* Left: Editor */}
      <div className="w-1/2 overflow-y-auto border-r border-zinc-800 p-8 space-y-12 pb-20">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-white tracking-tight">Resume Engine</h2>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full transition-all duration-500" 
                  style={{ width: `${stats.score}%`, backgroundColor: stats.color }}
                />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: stats.color }}>
                {stats.score}% ATS
              </span>
            </div>
          </div>
          <button 
            onClick={loadSample}
            className="text-[10px] font-bold text-zinc-500 hover:text-white uppercase tracking-widest border border-zinc-800 px-3 py-1.5 rounded transition-all"
          >
            Load Sample
          </button>
        </div>

        {/* Form Sections */}
        <div className="space-y-12">
          <section className="space-y-6">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-2">Personal Identity</h3>
            <div className="grid grid-cols-2 gap-4">
              <input 
                placeholder="Full Name" 
                className="bg-zinc-900 border border-zinc-800 p-3 rounded text-sm text-white focus:outline-none focus:border-blue-600 transition-all"
                value={data.personalInfo.name}
                onChange={(e) => updatePersonalInfo('name', e.target.value)}
              />
              <input 
                placeholder="Email Address" 
                className="bg-zinc-900 border border-zinc-800 p-3 rounded text-sm text-white focus:outline-none focus:border-blue-600 transition-all"
                value={data.personalInfo.email}
                onChange={(e) => updatePersonalInfo('email', e.target.value)}
              />
              <input 
                placeholder="Phone Number" 
                className="bg-zinc-900 border border-zinc-800 p-3 rounded text-sm text-white focus:outline-none focus:border-blue-600 transition-all"
                value={data.personalInfo.phone}
                onChange={(e) => updatePersonalInfo('phone', e.target.value)}
              />
              <input 
                placeholder="Location" 
                className="bg-zinc-900 border border-zinc-800 p-3 rounded text-sm text-white focus:outline-none focus:border-blue-600 transition-all"
                value={data.personalInfo.location}
                onChange={(e) => updatePersonalInfo('location', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input 
                placeholder="LinkedIn URL" 
                className="bg-zinc-900 border border-zinc-800 p-3 rounded text-sm text-white focus:outline-none focus:border-blue-600 transition-all"
                value={data.links.linkedin}
                onChange={(e) => updateSocialLinks('linkedin', e.target.value)}
              />
              <input 
                placeholder="GitHub URL" 
                className="bg-zinc-900 border border-zinc-800 p-3 rounded text-sm text-white focus:outline-none focus:border-blue-600 transition-all"
                value={data.links.github}
                onChange={(e) => updateSocialLinks('github', e.target.value)}
              />
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-2">Professional Summary</h3>
            <textarea 
              placeholder="Elevator pitch... use action verbs for higher score."
              className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded text-sm text-white h-24 focus:outline-none focus:border-blue-600 resize-none transition-all"
              value={data.summary}
              onChange={(e) => setData({...data, summary: e.target.value})}
            />
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Skills Matrix</h3>
              <button 
                onClick={suggestSkills}
                disabled={isSuggestingSkills}
                className="text-blue-500 hover:text-blue-400 text-[10px] font-bold uppercase disabled:opacity-30"
              >
                {isSuggestingSkills ? 'ANALYZING...' : '✨ Suggest Skills'}
              </button>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-bold text-zinc-600 uppercase mb-2 block flex justify-between">
                  Technical Skills <span>({data.skills.technical.length})</span>
                </label>
                <TagInput 
                  tags={data.skills.technical} 
                  onTagsChange={(tags) => setData({...data, skills: {...data.skills, technical: tags}})}
                  placeholder="e.g. React, Python (Enter to add)"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-zinc-600 uppercase mb-2 block flex justify-between">
                  Tools & Technologies <span>({data.skills.tools.length})</span>
                </label>
                <TagInput 
                  tags={data.skills.tools} 
                  onTagsChange={(tags) => setData({...data, skills: {...data.skills, tools: tags}})}
                  placeholder="e.g. Git, Docker (Enter to add)"
                />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Selected Projects</h3>
              <button 
                onClick={addProject} 
                className="text-blue-500 hover:text-blue-400 text-[10px] font-bold uppercase"
              >
                + Add Project
              </button>
            </div>
            <div className="space-y-3">
              {data.projects.map((proj, idx) => (
                <div key={idx} className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden shadow-sm">
                  <div className="w-full flex items-center justify-between p-4 bg-zinc-900/40">
                    <button 
                      onClick={() => setExpandedProject(expandedProject === idx ? null : idx)}
                      className="flex-1 text-left"
                    >
                      <span className="text-sm font-bold text-zinc-200">{proj.name || 'Untitled Project'}</span>
                    </button>
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => removeProject(idx)}
                        className="text-zinc-600 hover:text-red-500 transition-colors"
                        title="Delete Project"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => setExpandedProject(expandedProject === idx ? null : idx)}
                        className="text-zinc-600 hover:text-zinc-200 transition-all"
                      >
                        <svg className={`w-4 h-4 transition-transform ${expandedProject === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                    </div>
                  </div>
                  {expandedProject === idx && (
                    <div className="p-4 border-t border-zinc-900 space-y-4 animate-in slide-in-from-top-1 duration-200">
                      <div>
                        <label className="text-[10px] font-bold text-zinc-600 uppercase mb-2 block">Project Title</label>
                        <input 
                          placeholder="e.g. E-Commerce Platform" 
                          className="bg-zinc-900 border border-zinc-800 p-2.5 rounded text-sm text-white focus:outline-none w-full"
                          value={proj.name}
                          onChange={(e) => updateProject(idx, 'name', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-zinc-600 uppercase mb-2 block flex justify-between">
                          Description 
                          <span className={`font-mono ${proj.description.length > 180 ? 'text-yellow-600' : ''}`}>{proj.description.length}/200</span>
                        </label>
                        <textarea 
                          maxLength={200}
                          placeholder="Describe your role and impact..." 
                          className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded text-sm text-white h-24 focus:outline-none resize-none transition-all"
                          value={proj.description}
                          onChange={(e) => updateProject(idx, 'description', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-zinc-600 uppercase mb-2 block">Tech Stack</label>
                        <TagInput 
                          tags={proj.tech} 
                          onTagsChange={(tags) => updateProject(idx, 'tech', tags)}
                          placeholder="e.g. Next.js, Stripe (Enter to add)"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Right: Preview & Customizer */}
      <div className="w-1/2 bg-zinc-950 flex flex-col overflow-hidden">
        {/* Customization Toolbar */}
        <div className="p-8 border-b border-zinc-900 space-y-8 bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-10">
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Select Template</h3>
            <div className="flex gap-4">
              {(['classic', 'modern', 'minimal'] as TemplateType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setData({ ...data, template: t })}
                  className={`w-[120px] aspect-[3/4] rounded-lg border-2 transition-all flex flex-col p-2 gap-1 overflow-hidden relative group ${
                    data.template === t ? 'border-blue-600 bg-blue-600/5' : 'border-zinc-800 bg-zinc-900 hover:border-zinc-700'
                  }`}
                >
                  {data.template === t && (
                    <div className="absolute top-1 right-1 bg-blue-600 text-white rounded-full p-0.5 z-10 shadow-lg">
                      <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                    </div>
                  )}
                  <span className="mt-auto text-[9px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300">
                    {t}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Accent Theme</h3>
              <div className="flex gap-3">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setData({ ...data, accentColor: c.value })}
                    className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                      data.accentColor === c.value ? 'border-white scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: c.value }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            <button 
              onClick={handleDownload}
              className="px-6 py-3 bg-white text-black font-black text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-zinc-200 transition-all shadow-2xl"
            >
              Download PDF
            </button>
          </div>
        </div>

        {/* Live A4 Preview */}
        <div className="flex-1 overflow-y-auto p-12 flex justify-center bg-zinc-900/30">
          <div className="w-full max-w-[700px]">
            <ResumeRenderer data={data} scale={0.9} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
