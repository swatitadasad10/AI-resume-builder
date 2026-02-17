
import React from 'react';
import { ResumeData } from '../types';

interface ResumeRendererProps {
  data: ResumeData;
  scale?: number;
}

const ResumeRenderer: React.FC<ResumeRendererProps> = ({ data, scale = 1 }) => {
  const { template, accentColor, personalInfo, summary, experience, projects, education, skills } = data;

  const containerClass = `resume-container w-full bg-white text-black shadow-2xl overflow-y-auto ${
    template === 'classic' ? 'font-serif' : 'font-sans'
  }`;

  const headingStyle = { color: accentColor };
  const borderStyle = { borderColor: accentColor };
  const bgStyle = { backgroundColor: accentColor };

  // --- SUB-COMPONENTS ---

  // Fix: Made children optional in the type definition to resolve "missing children" errors during JSX parsing
  const SectionTitle = ({ children }: { children?: React.ReactNode }) => {
    if (template === 'classic') {
      return (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] pb-1 border-b-2 border-zinc-200" style={headingStyle}>
            {children}
          </h2>
        </div>
      );
    }
    if (template === 'modern') {
      return (
        <h2 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-zinc-400">
          {children}
        </h2>
      );
    }
    return (
      <h2 className="text-sm font-bold tracking-tight mb-3" style={headingStyle}>
        {children}
      </h2>
    );
  };

  const TechPills = ({ tech }: { tech: string[] }) => (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {tech.map((t, i) => (
        <span key={i} className="px-1.5 py-0.5 bg-zinc-100 border border-zinc-200 text-black text-[9px] font-bold uppercase rounded">
          {t}
        </span>
      ))}
    </div>
  );

  const ProjectLinks = ({ github, live }: { github?: string, live?: string }) => (
    <div className="flex items-center gap-3">
      {github && (
        <a href={github.startsWith('http') ? github : `https://${github}`} target="_blank" className="text-zinc-400 hover:text-black transition-colors">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
        </a>
      )}
      {live && (
        <a href={live.startsWith('http') ? live : `https://${live}`} target="_blank" className="text-zinc-400 hover:text-black transition-colors">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
      )}
    </div>
  );

  // --- LAYOUT RENDERS ---

  const renderClassic = () => (
    <div className="p-12 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold uppercase tracking-widest" style={headingStyle}>
          {personalInfo.name || 'YOUR NAME'}
        </h1>
        <div className="text-[10px] space-x-2 text-zinc-500 font-medium">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.email && <span>| {personalInfo.email}</span>}
          {personalInfo.phone && <span>| {personalInfo.phone}</span>}
        </div>
      </div>

      {summary && (
        <section>
          <SectionTitle>Professional Profile</SectionTitle>
          <p className="text-sm leading-relaxed text-zinc-700">{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="space-y-6">
          <SectionTitle>Experience</SectionTitle>
          {experience.map((exp, idx) => (
            <div key={idx} className="space-y-1 break-inside-avoid">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-sm text-zinc-900">{exp.role} @ {exp.company}</h3>
                <span className="text-[10px] font-bold text-zinc-400 italic">{exp.duration}</span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-700 whitespace-pre-line">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="space-y-6">
          <SectionTitle>Selected Projects</SectionTitle>
          {projects.map((proj, idx) => (
            <div key={idx} className="space-y-2 break-inside-avoid">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-sm text-zinc-900">{proj.name}</h3>
                <ProjectLinks github={proj.githubUrl} live={proj.liveUrl} />
              </div>
              <p className="text-sm text-zinc-700 leading-snug">{proj.description}</p>
              <TechPills tech={proj.tech} />
            </div>
          ))}
        </section>
      )}

      {(skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0) && (
        <section className="space-y-4">
          <SectionTitle>Skills & Expertise</SectionTitle>
          <div className="grid grid-cols-2 gap-8">
            {skills.technical.length > 0 && (
              <div>
                <h4 className="text-[10px] font-bold text-zinc-400 uppercase mb-2">Technical</h4>
                <p className="text-sm text-zinc-700 leading-relaxed">{skills.technical.join(', ')}</p>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div>
                <h4 className="text-[10px] font-bold text-zinc-400 uppercase mb-2">Tools</h4>
                <p className="text-sm text-zinc-700 leading-relaxed">{skills.tools.join(', ')}</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );

  const renderModern = () => (
    <div className="flex min-h-full">
      {/* Sidebar */}
      <div className="w-1/3 p-8 text-white space-y-8" style={bgStyle}>
        <div className="space-y-1">
          <h1 className="text-2xl font-black uppercase leading-tight">
            {personalInfo.name || 'YOUR NAME'}
          </h1>
          <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest">Candidate</p>
        </div>

        <section className="space-y-4">
          <SectionTitle>Contact</SectionTitle>
          <div className="space-y-3 text-[10px] font-bold uppercase tracking-wider opacity-90">
            {personalInfo.location && <div className="flex items-center gap-2">📍 {personalInfo.location}</div>}
            {personalInfo.email && <div className="flex items-center gap-2">✉️ {personalInfo.email}</div>}
            {personalInfo.phone && <div className="flex items-center gap-2">📞 {personalInfo.phone}</div>}
          </div>
        </section>

        <section className="space-y-6">
          <SectionTitle>Expertise</SectionTitle>
          <div className="space-y-6">
            {skills.technical.length > 0 && (
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase opacity-60 tracking-widest">Technical</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.technical.map((s, i) => (
                    <span key={i} className="px-2 py-1 bg-white/10 rounded text-[9px] font-bold uppercase">{s}</span>
                  ))}
                </div>
              </div>
            )}
            {skills.soft.length > 0 && (
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase opacity-60 tracking-widest">Soft Skills</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.soft.map((s, i) => (
                    <span key={i} className="px-2 py-1 bg-black/20 rounded text-[9px] font-bold uppercase">{s}</span>
                  ))}
                </div>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase opacity-60 tracking-widest">Tools</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.tools.map((s, i) => (
                    <span key={i} className="px-2 py-1 bg-black/40 border border-white/5 rounded text-[9px] font-bold uppercase">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-10 space-y-10">
        {summary && (
          <section className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-300">Profile</h2>
            <p className="text-sm leading-relaxed text-zinc-700">{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-300">Experience</h2>
            {experience.map((exp, idx) => (
              <div key={idx} className="space-y-1 break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-sm text-zinc-900">{exp.role}</h3>
                  <span className="text-[10px] font-bold text-zinc-400">{exp.duration}</span>
                </div>
                <p className="text-xs font-bold uppercase text-zinc-500 mb-2">{exp.company}</p>
                <p className="text-sm leading-relaxed text-zinc-700 whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-300">Projects</h2>
            {projects.map((proj, idx) => (
              <div key={idx} className="space-y-2 break-inside-avoid border-l-2 border-zinc-50 pl-4 py-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-sm text-zinc-900">{proj.name}</h3>
                  <ProjectLinks github={proj.githubUrl} live={proj.liveUrl} />
                </div>
                <p className="text-sm text-zinc-700 leading-snug">{proj.description}</p>
                <TechPills tech={proj.tech} />
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );

  const renderMinimal = () => (
    <div className="p-16 space-y-12">
      <header className="space-y-2">
        <h1 className="text-5xl font-light tracking-tighter" style={headingStyle}>
          {personalInfo.name || 'YOUR NAME'}
        </h1>
        <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">
          {personalInfo.location} • {personalInfo.email}
        </div>
      </header>

      {summary && (
        <section className="max-w-2xl">
          <p className="text-md font-light leading-relaxed text-zinc-600">{summary}</p>
        </section>
      )}

      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-8 space-y-12">
          {experience.length > 0 && (
            <section className="space-y-8">
              <SectionTitle>Experience</SectionTitle>
              {experience.map((exp, idx) => (
                <div key={idx} className="space-y-2 break-inside-avoid">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-md text-zinc-900">{exp.role}</h3>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{exp.duration}</span>
                  </div>
                  <div className="text-[11px] font-bold uppercase text-zinc-500 tracking-wider">{exp.company}</div>
                  <p className="text-sm leading-relaxed text-zinc-700 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section className="space-y-8">
              <SectionTitle>Projects</SectionTitle>
              {projects.map((proj, idx) => (
                <div key={idx} className="space-y-2 break-inside-avoid">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-md text-zinc-900">{proj.name}</h3>
                    <ProjectLinks github={proj.githubUrl} live={proj.liveUrl} />
                  </div>
                  <p className="text-sm text-zinc-700 leading-relaxed">{proj.description}</p>
                  <TechPills tech={proj.tech} />
                </div>
              ))}
            </section>
          )}
        </div>

        <div className="col-span-4 space-y-12">
          <section className="space-y-6">
            <SectionTitle>Expertise</SectionTitle>
            <div className="space-y-8">
              {skills.technical.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-bold text-zinc-300 uppercase mb-3 tracking-widest">Technical</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.technical.map((s, i) => (
                      <span key={i} className="px-2 py-1 border border-zinc-100 text-[9px] font-bold uppercase text-zinc-600">{s}</span>
                    ))}
                  </div>
                </div>
              )}
              {skills.tools.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-bold text-zinc-300 uppercase mb-3 tracking-widest">Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.tools.map((s, i) => (
                      <span key={i} className="px-2 py-1 bg-zinc-50 text-[9px] font-bold uppercase text-zinc-500">{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  return (
    <div 
      className={containerClass} 
      style={{ transform: `scale(${scale})`, transformOrigin: 'top center', minHeight: '1000px' }}
    >
      {template === 'classic' && renderClassic()}
      {template === 'modern' && renderModern()}
      {template === 'minimal' && renderMinimal()}

      {!personalInfo.name && !summary && experience.length === 0 && projects.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-zinc-200 py-40 no-print">
          <p className="text-sm font-bold uppercase tracking-[0.3em]">Content Pipeline Empty</p>
        </div>
      )}
    </div>
  );
};

export default ResumeRenderer;
