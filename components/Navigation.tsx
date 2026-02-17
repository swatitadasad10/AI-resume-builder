
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  // Don't show this nav on build track routes
  if (location.pathname.startsWith('/rb/')) return null;

  return (
    <nav className="h-16 border-b border-zinc-800 bg-black flex items-center justify-between px-8 sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-8 h-8 bg-white text-black rounded flex items-center justify-center font-bold transition-transform group-hover:scale-110">
          RB
        </div>
        <span className="font-bold text-lg tracking-tight text-white">AI Resume Builder</span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {[
          { path: '/builder', label: 'Builder' },
          { path: '/preview', label: 'Preview' },
          { path: '/proof', label: 'Proof' },
        ].map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`text-sm font-medium transition-colors ${
              isActive(link.path) ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Link 
          to="/rb/01-problem" 
          className="text-[10px] font-bold text-zinc-600 hover:text-zinc-400 uppercase tracking-widest border border-zinc-800 px-3 py-1 rounded-full transition-all"
        >
          Build Track
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;
