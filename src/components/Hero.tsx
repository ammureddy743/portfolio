import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Award, Camera, Code2, Crown, Mail, Mouse, Sparkles } from 'lucide-react';
import { playSfx } from '../utils/sound';

interface HeroProps {
  onContactClick: () => void;
}

const GithubMark = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>;
const LinkedinMark = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.53 1.53 0 0 0 1.54-1.53c0-.85-.69-1.54-1.54-1.54a1.54 1.54 0 0 0-1.53 1.54c0 .84.69 1.53 1.53 1.53m1.4 9.74v-8.37H5.06v8.37z"/></svg>;

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('lk_avatar_img');
    if (saved) setPhotoUrl(saved);
  }, []);

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPhotoUrl(result);
      localStorage.setItem('lk_avatar_img', result);
      playSfx('success');
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="home" className="hero-screen relative overflow-hidden">
      <div className="hero-copy">
        <div className="hero-availability"><span />Available for work</div>
        <h1>
          <span className="hero-word" style={{ '--word-index': 0 } as React.CSSProperties}>Hi,</span>{' '}
          <span className="hero-word" style={{ '--word-index': 1 } as React.CSSProperties}>I’m</span>
          <br/>
          <span>
            <span className="hero-word" style={{ '--word-index': 2 } as React.CSSProperties}>Lakshmi</span>{' '}
            <span className="hero-word" style={{ '--word-index': 3 } as React.CSSProperties}>Chandrakala</span>
          </span>{' '}
          <b className="hero-word" style={{ '--word-index': 4 } as React.CSSProperties} aria-hidden="true">👋</b>
        </h1>
        <h2 className="hero-word" style={{ '--word-index': 5 } as React.CSSProperties}>I Build Digital Experiences.</h2>
        <p className="hero-word" style={{ '--word-index': 6 } as React.CSSProperties}>A passionate developer who loves turning ideas into modern web applications.</p>

        <div className="hero-actions">
          <a href="#portfolio" onClick={() => playSfx('click')} className="btn-orange">
            View My Work <ArrowRight size={18}/>
          </a>
          <button onClick={() => { playSfx('click'); onContactClick(); }} className="btn-outline">
            <Mail size={18}/> Contact Me
          </button>
        </div>

        <div className="hero-socials" aria-label="Social links">
          <a href="https://github.com/ammureddy743" target="_blank" rel="noopener noreferrer" aria-label="GitHub" onClick={() => playSfx('click')}><GithubMark/></a>
          <a href="https://linkedin.com/in/lakshmi-chandrakala-gurrala-710909255" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" onClick={() => playSfx('click')}><LinkedinMark/></a>
          <a href="https://leetcode.com/u/X2UeLl2I3Y/" target="_blank" rel="noopener noreferrer" aria-label="LeetCode" onClick={() => playSfx('click')}><Code2/></a>
          <a href="https://hackerrank.com/profile/gurralaammureddy" target="_blank" rel="noopener noreferrer" aria-label="HackerRank" onClick={() => playSfx('click')}><Award/></a>
          <button onClick={() => { playSfx('click'); onContactClick(); }} aria-label="Email me"><Mail/></button>
        </div>

        <button className="hero-scroll" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
          <Mouse size={21}/> <span>Scroll to explore</span>
        </button>
      </div>

      <div className="hero-art" aria-label="Portrait illustration">
        <div className="hero-art-blob hero-art-blob-one" />
        <div className="hero-art-blob hero-art-blob-two" />
        <Sparkles className="hero-spark hero-spark-one" size={29}/>
        <Sparkles className="hero-spark hero-spark-two" size={21}/>
        <Crown className="hero-crown" size={72} strokeWidth={1.5}/>
        <div className="hero-handwritten">Dream<br/>Code<br/>Create <span>♡</span></div>
        <div className="hero-portrait-wrap">
          <img src={photoUrl || 'assets/developer-portrait.svg'} alt="Illustrated portrait of Lakshmi Chandrakala" />
          <button className="hero-photo-edit" onClick={() => fileInputRef.current?.click()}>
            <Camera size={18}/> Change portrait
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" aria-label="Upload a portrait" />
        </div>
        <div className="hero-code-mark" aria-hidden="true">&lt;/&gt;</div>
      </div>
    </section>
  );
};
