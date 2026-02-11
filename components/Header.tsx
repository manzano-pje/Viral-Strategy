
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-white/5 py-4 px-6 mb-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-indigo-500 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">ViralStrategy <span className="text-indigo-400">AI</span></h1>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Content Intelligence Bureau</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Estratégia</a>
          <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Benchmarks</a>
          <div className="h-4 w-[1px] bg-white/10"></div>
          <button className="text-xs font-bold px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all">
            MODO EXPERT
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
