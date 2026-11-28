import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const skills = [
  { label: 'React', mark: '⚛', style: 'react' },
  { label: 'Next.js', mark: 'N', style: 'next' },
  { label: 'JavaScript', mark: 'JS', style: 'javascript' },
  { label: 'TypeScript', mark: 'TS', style: 'typescript' },
  { label: 'Python', mark: 'Py', style: 'python' },
  { label: 'Tailwind CSS', mark: '≈', style: 'tailwind' },
  { label: 'Node.js', mark: '⬡', style: 'node' },
  { label: 'SQL', mark: '▤', style: 'sql' },
  { label: 'Git', mark: '◇', style: 'git' },
  { label: 'GitHub', mark: '●', style: 'github' },
  { label: 'Figma', mark: 'F', style: 'figma' },
  { label: 'Docker', mark: '▰', style: 'docker' },
];

export const Services: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.14 });

  return (
    <section ref={sectionRef} id="skills" className="skills-screen px-6 sm:px-10 lg:px-16 py-20 border-b border-zinc-800/60">
      <div className="skills-screen-inner">
        <div className={`skills-intro reveal ${inView ? 'is-visible' : ''}`}>
          <span className="skills-eyebrow">My Skills</span>
          <h2>Technologies<br/>I Work With</h2>
          <p>A blend of modern technologies to build scalable and innovative solutions.</p>
          <button type="button" className="btn-orange skills-more" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show Less' : 'View All Skills'} <ArrowRight size={15}/>
          </button>
          {showAll && <p className="skills-extra">Frontend · React · TypeScript · React Native · Python · Flask · SQL · Git · ServiceNow CSA</p>}
        </div>
        <div className="skill-tiles">
          {skills.map(({ label, mark, style }, index) => (
            <div
              key={label}
              className={`skill-tile figma-card reveal ${inView ? 'is-visible' : ''}`}
              style={{ '--stagger': index } as React.CSSProperties}
            >
              <span className={`skill-brand skill-brand-${style}`}>{mark}</span>
              <span className="skill-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
