import React from 'react';
import { Atom, Braces, Code2, Database, GitBranch, Layers, Palette, ShieldCheck, Smartphone, Terminal, Wind } from 'lucide-react';

const skills = [
  { label: 'React', icon: Atom },
  { label: 'JavaScript', icon: Braces },
  { label: 'TypeScript', icon: Code2 },
  { label: 'React Native', icon: Smartphone },
  { label: 'Tailwind CSS', icon: Wind },
  { label: 'Python', icon: Terminal },
  { label: 'Flask', icon: Layers },
  { label: 'SQL', icon: Database },
  { label: 'Git', icon: GitBranch },
  { label: 'Figma', icon: Palette },
  { label: 'ServiceNow CSA', icon: ShieldCheck },
];

export const Services: React.FC = () => (
  <section id="skills" className="px-6 sm:px-10 lg:px-16 py-20 border-b border-zinc-800/60">
    <div className="max-w-7xl mx-auto skills-panel">
      <header className="mb-5">
        <span className="inline-flex px-3 py-1 rounded-full bg-[#EEDBCB] text-[#70472F] text-xs font-bold">MY SKILLS</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">Technologies I work with</h2>
        <p className="text-sm text-zinc-400 mt-2">Tools I use to design and build responsive digital experiences.</p>
      </header>
      <div className="skill-tiles grid grid-cols-3 gap-2.5">
        {skills.map(({ label, icon: Icon }) => (
          <div key={label} className="skill-tile figma-card flex flex-col items-center justify-center text-center gap-2">
            <span className="skill-tile-icon"><Icon size={22} strokeWidth={2.2}/></span>
            <span className="text-[11px] font-semibold leading-tight">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
