import React, { useEffect, useState } from 'react';
import { ArrowDownToLine, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    setPhotoUrl(localStorage.getItem('lk_avatar_img'));
  }, []);

  return (
    <section id="about" className="about-screen px-6 sm:px-10 lg:px-16 py-20 border-b border-zinc-800/60">
      <div className="about-screen-inner">
        <div className="about-copy">
          <span className="about-eyebrow">About Me</span>
          <h2>Nice to meet you!<br/>I’m <span>Lakshmi Chandrakala</span></h2>
          <p>
            I’m a creative developer with a passion for building beautiful, responsive and user-friendly web applications. I love exploring new technologies, creating innovative solutions, and learning something new every day.
          </p>
          <a href="/assets/Lakshmi_Chandrakala_Resume.pdf" download className="btn-orange about-download">
            Download CV <ArrowDownToLine size={15}/>
          </a>
          <div className="about-stats">
            <div><strong>7+</strong><span>Months Experience</span></div>
            <div><strong>4</strong><span>Projects</span></div>
            <div><strong><Sparkles size={22}/></strong><span>CSA Certified</span></div>
          </div>
        </div>
        <div className="about-portrait-area">
          <div className="about-portrait-backdrop"/>
          <Sparkles className="about-sparkle" size={23}/>
          <span className="about-rays" aria-hidden="true">⌁</span>
          <div className="about-portrait-frame">
            <img src={photoUrl || 'assets/developer-portrait.svg'} alt="Illustrated portrait of Lakshmi Chandrakala"/>
          </div>
          <div className="about-plant" aria-hidden="true">✦</div>
        </div>
      </div>
    </section>
  );
};
