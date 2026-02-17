
import React, { useState, useEffect } from 'react';
import { BuildState } from '../types';
import { STEPS } from '../constants';
import TopBar from '../components/TopBar';

interface ProofPageProps {
  state: BuildState;
  updateState: (newState: BuildState) => void;
}

const CHECKLIST_ITEMS = [
  "All form sections save to localStorage",
  "Live preview updates in real-time",
  "Template switching preserves data",
  "Color theme persists after refresh",
  "ATS score calculates correctly",
  "Score updates live on edit",
  "Export buttons work (copy/download)",
  "Empty states handled gracefully",
  "Mobile responsive layout works",
  "No console errors on any page"
];

const ProofPage: React.FC<ProofPageProps> = ({ state, updateState }) => {
  const [links, setLinks] = useState({
    lovable: state.lovableLink || '',
    github: state.githubLink || '',
    deploy: state.deployLink || '',
  });

  const [copied, setCopied] = useState(false);

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleToggleChecklist = (item: string) => {
    const newChecklist = state.checklist.includes(item)
      ? state.checklist.filter(i => i !== item)
      : [...state.checklist, item];
    
    updateState({ ...state, checklist: newChecklist });
  };

  const handleSaveLinks = () => {
    updateState({
      ...state,
      lovableLink: links.lovable,
      githubLink: links.github,
      deployLink: links.deploy,
    });
  };

  // Auto-save links on change
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSaveLinks();
    }, 500);
    return () => clearTimeout(timer);
  }, [links]);

  const isStepsComplete = state.completedSteps.length === 8;
  const isChecklistComplete = state.checklist.length === CHECKLIST_ITEMS.length;
  const isLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deploy);
  const isShipped = isStepsComplete && isChecklistComplete && isLinksValid;

  const handleCopyFinal = () => {
    const summary = `
AI Resume Builder — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deploy}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
    `.trim();
    
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black overflow-hidden">
      <TopBar stepNumber={0} isProofPage={true} />
      
      <div className="flex-1 overflow-y-auto p-8 bg-zinc-950">
        <div className="max-w-6xl mx-auto pb-20">
          <header className="mb-12">
            <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Project Proof of Build</h2>
            <p className="text-zinc-400 max-w-2xl font-medium leading-relaxed">
              Finalize Project 3 by verifying all build milestones, completing the performance checklist, and providing deployment credentials.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Status & Checklist */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Milestone Tracker */}
              <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
                  <h3 className="font-bold text-white uppercase text-xs tracking-widest">Build Milestones</h3>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">{state.completedSteps.length} / 8 Verified</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 p-6 gap-4 bg-zinc-950/30">
                  {STEPS.map((step) => {
                    const done = state.completedSteps.includes(step.id);
                    return (
                      <div key={step.id} className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${done ? 'bg-zinc-900/50 border-zinc-800' : 'bg-black/20 border-zinc-900 opacity-40'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${done ? 'bg-zinc-800 text-blue-400' : 'bg-zinc-900 text-zinc-600'}`}>
                          {step.number}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-bold truncate ${done ? 'text-zinc-200' : 'text-zinc-500'}`}>{step.title}</p>
                          <p className="text-[9px] uppercase tracking-tighter text-zinc-600">{done ? 'Artifact Logged' : 'Awaiting Completion'}</p>
                        </div>
                        {done && (
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Validation Checklist */}
              <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-zinc-800 bg-zinc-900/50">
                  <h3 className="font-bold text-white uppercase text-xs tracking-widest">Performance Checklist</h3>
                </div>
                <div className="p-6 space-y-3 bg-zinc-950/30">
                  {CHECKLIST_ITEMS.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => handleToggleChecklist(item)}
                      className="w-full flex items-center gap-4 p-4 rounded-xl border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all text-left group"
                    >
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                        state.checklist.includes(item) ? 'bg-blue-600 border-blue-600' : 'border-zinc-700 group-hover:border-zinc-500'
                      }`}>
                        {state.checklist.includes(item) && (
                          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-xs font-medium ${state.checklist.includes(item) ? 'text-zinc-200' : 'text-zinc-500'}`}>
                        {item}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column: Links & Submission */}
            <div className="lg:col-span-4 space-y-10">
              
              {/* Deployment Links */}
              <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl">
                <h3 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Deployment URLs</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold text-zinc-500 uppercase mb-2 block tracking-widest">Lovable Preview</label>
                    <input 
                      type="text" 
                      placeholder="https://lovable.dev/projects/..."
                      className={`w-full bg-black border rounded-xl p-4 text-sm text-zinc-200 focus:outline-none transition-all ${
                        links.lovable && !isValidUrl(links.lovable) ? 'border-red-900/50' : links.lovable ? 'border-zinc-700' : 'border-zinc-800'
                      }`}
                      value={links.lovable}
                      onChange={(e) => setLinks({...links, lovable: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-zinc-500 uppercase mb-2 block tracking-widest">GitHub Repository</label>
                    <input 
                      type="text" 
                      placeholder="https://github.com/user/repo"
                      className={`w-full bg-black border rounded-xl p-4 text-sm text-zinc-200 focus:outline-none transition-all ${
                        links.github && !isValidUrl(links.github) ? 'border-red-900/50' : links.github ? 'border-zinc-700' : 'border-zinc-800'
                      }`}
                      value={links.github}
                      onChange={(e) => setLinks({...links, github: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-zinc-500 uppercase mb-2 block tracking-widest">Live Deployment</label>
                    <input 
                      type="text" 
                      placeholder="https://project.vercel.app"
                      className={`w-full bg-black border rounded-xl p-4 text-sm text-zinc-200 focus:outline-none transition-all ${
                        links.deploy && !isValidUrl(links.deploy) ? 'border-red-900/50' : links.deploy ? 'border-zinc-700' : 'border-zinc-800'
                      }`}
                      value={links.deploy}
                      onChange={(e) => setLinks({...links, deploy: e.target.value})}
                    />
                  </div>
                </div>
              </section>

              {/* Submission Logic */}
              <div className={`rounded-2xl p-8 transition-all duration-700 shadow-2xl border ${
                isShipped 
                ? 'bg-zinc-100 text-black border-white' 
                : 'bg-zinc-900/50 text-zinc-500 border-zinc-800'
              }`}>
                {isShipped ? (
                  <div className="space-y-6 animate-in fade-in duration-1000">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <h4 className="font-black text-xl tracking-tight uppercase">Ready to Ship</h4>
                      </div>
                      <p className="text-sm font-medium opacity-70 leading-relaxed">
                        Project 3 validation successful. All build milestones are verified and performance benchmarks met.
                      </p>
                    </div>
                    
                    <button 
                      onClick={handleCopyFinal}
                      className="w-full py-4 bg-black text-white font-black rounded-xl text-sm transition-all flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 shadow-xl"
                    >
                      {copied ? 'SUBMISSION COPIED' : 'COPY FINAL SUBMISSION'}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                    </button>
                    
                    <div className="pt-4 border-t border-black/10 text-center">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em]">Project 3 Shipped Successfully.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <h4 className="font-bold text-lg text-white mb-2">Build Incomplete</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                        <span>Milestones</span>
                        <span className={isStepsComplete ? 'text-blue-500' : ''}>{state.completedSteps.length} / 8</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                        <span>Checklist</span>
                        <span className={isChecklistComplete ? 'text-blue-500' : ''}>{state.checklist.length} / 10</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                        <span>URLs Validated</span>
                        <span className={isLinksValid ? 'text-blue-500' : ''}>{isLinksValid ? 'YES' : 'NO'}</span>
                      </div>
                    </div>
                    <p className="text-xs italic opacity-50 text-center">Complete all requirements to unlock final submission.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProofPage;
