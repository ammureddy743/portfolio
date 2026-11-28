import React, { useEffect, useState } from 'react';
import { ArrowDownToLine } from 'lucide-react';
import { useCountUp, useInView } from '../hooks/useInView';

export const About: React.FC = () => {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.16 });
  const monthsCount = useCountUp(7, inView, 900);
  const projectsCount = useCountUp(4, inView, 800);
  const dedicationCount = useCountUp(100, inView, 1000);

  useEffect(() => {
    setPhotoUrl(localStorage.getItem('lk_avatar_img'));
  }, []);

  return (
    <section ref={sectionRef} id="about" className="about-screen px-6 sm:px-10 lg:px-16 py-20 border-b border-zinc-800/60">
      <svg className="about-bg-art" viewBox="0 0 420 480" fill="none" aria-hidden="true">
        <path d="M240 480 C295 405, 355 375, 420 365 L420 480 Z" fill="#EBD3BE" fillOpacity="0.55" />
        <path d="M310 480 C345 430, 385 408, 420 402 L420 480 Z" fill="#C9A38A" fillOpacity="0.35" />
      </svg>
      <div className="about-screen-inner">
        <div className="about-copy">
          <span className={`about-eyebrow reveal ${inView ? 'is-visible' : ''}`} style={{ '--stagger': 0 } as React.CSSProperties}>About Me</span>
          <h2 className={`reveal ${inView ? 'is-visible' : ''}`} style={{ '--stagger': 1 } as React.CSSProperties}>Nice to meet you!<br/>I’m <span>Lakshmi Chandrakala</span></h2>
          <p className={`reveal ${inView ? 'is-visible' : ''}`} style={{ '--stagger': 2 } as React.CSSProperties}>
            I’m a creative developer with a passion for building beautiful, responsive and user-friendly web applications. I love exploring new technologies, creating innovative solutions, and learning something new every day.
          </p>
          <a href="/assets/Lakshmi_Chandrakala_Resume.pdf" download className={`btn-orange about-download reveal ${inView ? 'is-visible' : ''}`} style={{ '--stagger': 3 } as React.CSSProperties}>
            Download CV <ArrowDownToLine size={15}/>
          </a>
          <div className={`about-stats reveal ${inView ? 'is-visible' : ''}`} style={{ '--stagger': 4 } as React.CSSProperties}>
            <div><strong>{monthsCount}+</strong><span>Months Experience</span></div>
            <div><strong>{projectsCount}</strong><span>Projects</span></div>
            <div><strong>{dedicationCount}%</strong><span>Dedication</span></div>
          </div>
        </div>
        <div className="about-portrait-area">
          <div className="about-portrait-backdrop"/>
          <svg className="about-sparkle" width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
            <path d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z" fill="#8E5D3F" />
            <path d="M27 19 L28.2 22.8 L32 24 L28.2 25.2 L27 29 L25.8 25.2 L22 24 L25.8 22.8 Z" fill="#C9A38A" />
          </svg>
          <svg className="about-rays" width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
            <path d="M8 22 L19 9" stroke="#7A4E32" strokeWidth="3" strokeLinecap="round" />
            <path d="M15 28 L33 17" stroke="#7A4E32" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M21 36 L36 31" stroke="#8E5D3F" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
          <div className={`about-portrait-frame reveal-scale ${inView ? 'is-visible' : ''}`} style={{ '--stagger': 2 } as React.CSSProperties}>
            <img src={photoUrl || '/assets/about-portrait.jpg'} alt="Portrait of Lakshmi Chandrakala"/>
          </div>
          <svg className="about-plant" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M8 38 C16 28, 28 18, 40 12 C34 26, 24 36, 8 38 Z" fill="#DFC3AA" fillOpacity="0.65" />
          </svg>
        </div>
      </div>
    </section>
  );
};
