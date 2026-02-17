
import React, { useState } from 'react';
import { StepDefinition } from '../types';

interface BuildPanelProps {
  step: StepDefinition;
  onArtifactSubmit: (artifact: string) => void;
  savedArtifact?: string;
}

const BuildPanel: React.FC<BuildPanelProps> = ({ step, onArtifactSubmit, savedArtifact }) => {
  const [artifact, setArtifact] = useState(savedArtifact || '');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(step.lovablePrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = () => {
    if (artifact.trim()) {
      onArtifactSubmit(artifact);
    }
  };

  return (
    <div className="h-full border-l border-zinc-800 bg-zinc-950/50 flex flex-col">
      <div className="p-4 border-b border-zinc-800 bg-zinc-900/50">
        <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">Build Engine</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <section>
          <label className="text-[10px] font-bold text-zinc-500 uppercase mb-2 block">Copy This Into Lovable</label>
          <div className="relative group">
            <textarea
              readOnly
              className="w-full h-40 bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-400 focus:outline-none mono resize-none"
              value={step.lovablePrompt}
            />
            <button 
              onClick={handleCopy}
              className="absolute top-2 right-2 px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold rounded transition-all shadow-lg"
            >
              {copied ? 'COPIED!' : 'COPY PROMPT'}
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <a 
            href="https://lovable.dev" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full py-3 bg-zinc-100 hover:bg-white text-zinc-950 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-white/5"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            BUILD IN LOVABLE
          </a>

          <div className="grid grid-cols-2 gap-2">
            <button className="py-2 bg-zinc-900 border border-zinc-800 hover:border-green-800 text-zinc-400 hover:text-green-500 text-[10px] font-bold rounded transition-all">
              IT WORKED
            </button>
            <button className="py-2 bg-zinc-900 border border-zinc-800 hover:border-red-800 text-zinc-400 hover:text-red-500 text-[10px] font-bold rounded transition-all">
              ERROR
            </button>
          </div>
          
          <button className="w-full py-2 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 text-[10px] font-bold rounded transition-all flex items-center justify-center gap-2">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            ADD SCREENSHOT
          </button>
        </section>

        <section className="pt-6 border-t border-zinc-800">
          <label className="text-[10px] font-bold text-zinc-500 uppercase mb-2 block">Upload Artifact (Required)</label>
          <textarea
            placeholder={step.artifactPlaceholder}
            className="w-full h-32 bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-200 focus:outline-none focus:border-blue-600 transition-colors mb-3"
            value={artifact}
            onChange={(e) => setArtifact(e.target.value)}
          />
          <button 
            onClick={handleSubmit}
            disabled={!artifact.trim()}
            className="w-full py-3 bg-blue-600 disabled:bg-zinc-800 disabled:text-zinc-500 hover:bg-blue-500 text-white font-bold rounded-lg text-sm transition-all"
          >
            SAVE ARTIFACT & UNLOCK NEXT
          </button>
        </section>
      </div>
    </div>
  );
};

export default BuildPanel;
