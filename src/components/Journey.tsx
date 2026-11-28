import React from 'react';
import { BriefcaseBusiness, GraduationCap, Sparkles } from 'lucide-react';

const milestones = [
  {
    period: '2022 – 2026',
    title: 'B.Tech in Computer Science',
    place: 'Sree Vahini Institute of Science & Technology',
    detail: 'Building a strong foundation in computer science, software development, and problem solving.',
    icon: GraduationCap,
  },
  {
    period: '7 months',
    title: 'Frontend Developer',
    place: 'The Team C',
    detail: 'Contributed to production web and mobile experiences with React, React Native, TypeScript, and Tailwind CSS.',
    icon: BriefcaseBusiness,
  },
  {
    period: 'Always learning',
    title: 'Growing as an engineer',
    place: 'Web · Mobile · ServiceNow',
    detail: 'Continuing to build useful products, strengthen engineering fundamentals, and explore new tools.',
    icon: Sparkles,
  },
];

export const Journey: React.FC = () => (
  <section id="journey" className="px-6 sm:px-10 lg:px-16 py-20 border-b border-zinc-800/60">
    <div className="max-w-5xl mx-auto">
      <header className="max-w-2xl mb-10">
        <span className="text-orange-500 font-bold text-xs uppercase tracking-widest">My Journey</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Learning, building, and growing</h2>
        <p className="text-zinc-400 mt-3">A few milestones from my education and early career.</p>
      </header>
      <div className="relative space-y-4 before:absolute before:left-6 before:top-8 before:bottom-8 before:w-px before:bg-[var(--border-color)]">
        {milestones.map(({ period, title, place, detail, icon: Icon }) => (
          <article key={title} className="figma-card relative grid grid-cols-[3rem_1fr] gap-4 items-start">
            <span className="relative z-10 w-12 h-12 rounded-full bg-[var(--bg-body)] border border-[var(--border-color)] flex items-center justify-center text-orange-500">
              <Icon size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold text-orange-500 mb-1">{period}</p>
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="text-sm text-zinc-500">{place}</p>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{detail}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
