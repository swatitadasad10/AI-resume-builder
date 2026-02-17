
import React from 'react';

const ProjectProof: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-black p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-4">
          <div className="w-12 h-1 bg-blue-600"></div>
          <h1 className="text-4xl font-bold text-white tracking-tight">Project Artifacts</h1>
          <p className="text-zinc-500 font-medium">Repository of verified builds, logs, and architectural proofs.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'System Architecture', status: 'Verified', date: 'Feb 24, 2025' },
            { title: 'Gemini Integration Logs', status: 'Pending', date: '--' },
            { title: 'PDF Engine Proof', status: 'Verified', date: 'Feb 22, 2025' },
            { title: 'ATS Score Simulator', status: 'Draft', date: 'Feb 25, 2025' },
          ].map((item, i) => (
            <div key={i} className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl space-y-4 group hover:border-zinc-700 transition-all">
              <div className="flex justify-between items-center">
                <h3 className="text-white font-bold">{item.title}</h3>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                  item.status === 'Verified' ? 'bg-green-500/10 text-green-500' : 
                  item.status === 'Draft' ? 'bg-blue-500/10 text-blue-500' : 'bg-zinc-800 text-zinc-500'
                }`}>
                  {item.status}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-zinc-600 font-mono">
                <span>Last Updated: {item.date}</span>
                <button className="text-zinc-400 group-hover:text-white underline underline-offset-4">View Source</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectProof;
