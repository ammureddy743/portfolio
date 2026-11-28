import React from 'react';
import { ArrowUp } from 'lucide-react';
import { playSfx } from '../utils/sound';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    playSfx('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="px-6 sm:px-10 lg:px-16 py-16 sm:py-20 min-h-[160px] flex items-center border-t border-zinc-800 bg-zinc-950 text-zinc-400 text-sm">
      <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8">
        
        {/* Left */}
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-orange-500 flex items-center justify-center font-black text-base text-white shrink-0">
            LC
          </div>
          <div>
            <span className="text-white text-sm sm:text-base font-bold block">Gurrala Lakshmi Chandrakala Reddy</span>
            <span className="text-xs text-zinc-500 font-mono">
              Engineered with React.js, TypeScript &amp; Tailwind CSS
            </span>
          </div>
        </div>

        {/* Center */}
        <div className="text-center sm:text-left text-zinc-500 text-xs font-mono">
          © {new Date().getFullYear()} Lakshmi Chandrakala. All rights reserved.
        </div>

        {/* Right: Back to Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold hover:border-orange-500 hover:text-white hover:-translate-y-0.5 transition-all"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-4 h-4 text-orange-500" />
        </button>

      </div>
    </footer>
  );
};

