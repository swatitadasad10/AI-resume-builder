
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StepDefinition, BuildState } from '../types';
import TopBar from '../components/TopBar';
import BuildPanel from '../components/BuildPanel';
import { STEPS } from '../constants';

interface StepPageProps {
  step: StepDefinition;
  state: BuildState;
  updateState: (newState: BuildState) => void;
}

const StepPage: React.FC<StepPageProps> = ({ step, state, updateState }) => {
  const navigate = useNavigate();
  const isArtifactCompleted = !!state.artifacts[step.id];
  const isLastStep = step.number === 8;

  const handleArtifactSubmit = (artifact: string) => {
    const newArtifacts = { ...state.artifacts, [step.id]: artifact };
    const newCompletedSteps = state.completedSteps.includes(step.id) 
      ? state.completedSteps 
      : [...state.completedSteps, step.id];
    
    updateState({
      ...state,
      artifacts: newArtifacts,
      completedSteps: newCompletedSteps,
    });
  };

  const handleNext = () => {
    if (isLastStep) {
      navigate('/rb/proof');
    } else {
      const nextStep = STEPS[step.number];
      navigate(nextStep.path);
    }
  };

  const handleBack = () => {
    if (step.number > 1) {
      const prevStep = STEPS[step.number - 2];
      navigate(prevStep.path);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black overflow-hidden">
      <TopBar stepNumber={step.number} />
      
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Main Workspace (70%) */}
        <main className="flex-1 flex flex-col overflow-hidden bg-zinc-950">
          <header className="px-8 py-6 border-b border-zinc-900 bg-zinc-950">
            <h2 className="text-3xl font-bold text-white mb-2">{step.title}</h2>
            <p className="text-zinc-400 max-w-2xl">{step.context}</p>
          </header>
          
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-zinc-900/50 rounded-2xl border border-zinc-800 p-8">
                <h3 className="text-lg font-bold text-zinc-100 mb-4">Task Instructions</h3>
                <p className="text-zinc-300 leading-relaxed mb-6">
                  {step.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-950/20 border border-blue-900/30 rounded-xl">
                    <h4 className="text-xs font-bold text-blue-400 uppercase mb-2">Key Outcome</h4>
                    <p className="text-sm text-zinc-300">Valid artifact saved in the build panel to unlock the next phase.</p>
                  </div>
                  <div className="p-4 bg-zinc-800/20 border border-zinc-700/30 rounded-xl">
                    <h4 className="text-xs font-bold text-zinc-500 uppercase mb-2">Resource</h4>
                    <p className="text-sm text-zinc-300 underline cursor-pointer hover:text-white transition-colors">KodNest Design System Guidelines</p>
                  </div>
                </div>
              </div>

              {isArtifactCompleted && (
                <div className="mt-8 p-4 bg-green-950/20 border border-green-900/30 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-green-400 font-bold text-sm">Step {step.number} artifact validated. You are ready to move forward.</span>
                </div>
              )}
            </div>
          </div>

          {/* Proof Footer */}
          <footer className="h-20 border-t border-zinc-800 bg-zinc-900/50 px-8 flex items-center justify-between">
            <button 
              onClick={handleBack}
              disabled={step.number === 1}
              className="px-6 py-2 border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-zinc-100 font-bold rounded-lg transition-all disabled:opacity-30"
            >
              BACK
            </button>
            <button 
              onClick={handleNext}
              disabled={!isArtifactCompleted}
              className="px-8 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-bold rounded-lg transition-all shadow-lg shadow-blue-600/10"
            >
              {isLastStep ? 'FINALIZE' : 'NEXT STEP'}
            </button>
          </footer>
        </main>

        {/* Secondary Build Panel (30%) */}
        <aside className="w-full md:w-[350px] lg:w-[400px] flex-shrink-0">
          <BuildPanel 
            step={step} 
            onArtifactSubmit={handleArtifactSubmit} 
            savedArtifact={state.artifacts[step.id]}
          />
        </aside>
      </div>
    </div>
  );
};

export default StepPage;
