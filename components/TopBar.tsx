
import React from 'react';
import { loadState } from '../services/storage';

interface TopBarProps {
  stepNumber: number;
  isProofPage?: boolean;
}

const TopBar: React.FC<TopBarProps> = ({ stepNumber, isProofPage }) => {
  const state = loadState();
  
  const isValidUrl = (url?: string) => {
    if (!url) return false;
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const isShipped = 
    state.completedSteps.length === 8 && 
    state.checklist.length === 10 &&
    isValidUrl(state.lovableLink) &&
    isValidUrl(state.githubLink) &&
    isValidUrl(state.deployLink);

  return (
    <div className="h-14 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white shadow-lg shadow-blue-600/20">
          RB
        </div>
        <h1 className="font-semibold text-zinc-100 hidden md:block tracking-tight">AI Resume Builder</h1>
      </div>
      
      <div className="flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">Project 3 Build Track</span>
        <span className="text-xs font-bold text-zinc-300">
          {isProofPage ? 'Validation Proof' : `Milestone ${stepNumber} / 8`}
        </span>
      </div>

      <div className="flex items-center gap-4">
        {isShipped ? (
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span className="text-[10px] uppercase font-black text-blue-400 tracking-widest">SHIPPED</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full">
            <div className="w-2 h-2 bg-zinc-600 rounded-full animate-pulse"></div>
            <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">In Progress</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopBar;
