
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BuildState } from './types';
import { loadState, saveState } from './services/storage';
import { STEPS } from './constants';
import StepPage from './pages/StepPage';
import ProofPage from './pages/ProofPage';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Preview from './pages/Preview';
import ProjectProof from './pages/ProjectProof';
import Navigation from './components/Navigation';

// Gating component to prevent skipping steps
const GatedRoute: React.FC<{ 
  children: React.ReactNode; 
  stepId: string; 
  state: BuildState; 
}> = ({ children, stepId, state }) => {
  const currentStepDef = STEPS.find(s => s.id === stepId);
  if (!currentStepDef) return <Navigate to="/rb/01-problem" replace />;
  if (currentStepDef.number === 1) return <>{children}</>;
  const prevStepId = STEPS[currentStepDef.number - 2].id;
  const isPrevCompleted = state.completedSteps.includes(prevStepId);
  if (!isPrevCompleted) {
    let furthestStepId = STEPS[0].id;
    for (const step of STEPS) {
      if (state.completedSteps.includes(step.id)) {
        const nextIdx = step.number;
        if (nextIdx < STEPS.length) furthestStepId = STEPS[nextIdx].id;
        else furthestStepId = 'proof';
      } else break;
    }
    return <Navigate to={`/rb/${furthestStepId}`} replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  const [state, setState] = useState<BuildState>(loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const updateState = (newState: BuildState) => {
    setState(newState);
  };

  return (
    <Router>
      <div className="min-h-screen bg-black flex flex-col">
        <Navigation />
        <main className="flex-1 overflow-hidden">
          <Routes>
            {/* Main Application Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/proof" element={<ProjectProof />} />

            {/* Build Track Routes */}
            {STEPS.map((step) => (
              <Route 
                key={step.id} 
                path={step.path} 
                element={
                  <GatedRoute stepId={step.id} state={state}>
                    <StepPage step={step} state={state} updateState={updateState} />
                  </GatedRoute>
                } 
              />
            ))}

            <Route 
              path="/rb/proof" 
              element={
                <GatedRoute stepId="08-ship" state={state}>
                  <ProofPage state={state} updateState={updateState} />
                </GatedRoute>
              } 
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
