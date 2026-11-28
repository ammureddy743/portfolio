import React from 'react';
import { ArrowRight, BadgeCheck, BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const milestones = [
  {
    period: '7 months',
    title: 'Frontend Developer · The Team C',
    detail: 'Working on modern web applications and cross-platform mobile experiences.',
    icon: BriefcaseBusiness,
  },
  {
    period: '2022 – 2026',
    title: 'B.Tech in Computer Science',
    detail: 'Sree Vahini Institute of Science & Technology.',
    icon: GraduationCap,
  },
  {
    period: 'Certification',
    title: 'ServiceNow CSA',
    detail: 'Certified System Administrator.',
    icon: BadgeCheck,
  },
];

export const Journey: React.FC = () => {
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.16 });

  return (
    <section ref={sectionRef} id="journey" className="journey-screen px-6 sm:px-10 lg:px-16 py-20 border-b border-zinc-800/60">
      <div className="journey-screen-inner">
        <div className={`journey-intro reveal ${inView ? 'is-visible' : ''}`}>
          <span className="journey-eyebrow">My Journey</span>
          <h2>Work Experience<br/>&amp; Education</h2>
          <p>A timeline of my professional journey and academic background.</p>
          <a href="/assets/Lakshmi_Chandrakala_Resume.pdf" target="_blank" rel="noreferrer" className="btn-orange journey-resume">
            View Resume <ArrowRight size={15}/>
          </a>
          <GraduationCap className="journey-cap" size={58} strokeWidth={1.3} aria-hidden="true"/>
        </div>
        <div className={`journey-timeline ${inView ? 'is-visible' : ''}`}>
          {milestones.map(({ period, title, detail, icon: Icon }, index) => (
            <article
              className="journey-item"
              key={title}
              style={{ '--stagger': index } as React.CSSProperties}
            >
              <span className="journey-marker"><Icon size={13}/></span>
              <p className="journey-period">{period}</p>
              <div className="journey-item-copy">
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
