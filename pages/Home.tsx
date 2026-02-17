
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-black text-white px-6">
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in zoom-in duration-700">
        <div className="inline-block px-4 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4">
          KodNest Premium Project
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-tight bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
          Build a Resume That <br /> Gets Read.
        </h1>
        
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
          The professional resume builder that balances premium design with high-performance content optimization.
        </p>
        
        <div className="pt-10">
          <Link 
            to="/builder" 
            className="group relative inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-zinc-200 transition-all shadow-2xl shadow-white/5"
          >
            Start Building
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
      
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl w-full text-center opacity-50">
        <div className="space-y-2">
          <h3 className="font-bold uppercase text-xs tracking-widest">ATS Ready</h3>
          <p className="text-sm text-zinc-500">Structured for machine readability.</p>
        </div>
        <div className="space-y-2">
          <h3 className="font-bold uppercase text-xs tracking-widest">Premium Design</h3>
          <p className="text-sm text-zinc-500">Minimalist aesthetics for max impact.</p>
        </div>
        <div className="space-y-2">
          <h3 className="font-bold uppercase text-xs tracking-widest">AI Enhanced</h3>
          <p className="text-sm text-zinc-500">Optimized by Gemini intelligence.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
