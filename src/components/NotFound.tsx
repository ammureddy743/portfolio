import React, { useEffect, useState } from 'react';
import { ArrowRight, Leaf, Sparkles } from 'lucide-react';

const links = [
  ['Home', '#home'], ['About', '#about'], ['Projects', '#portfolio'],
  ['Skills', '#skills'], ['Blog', '#blog'], ['Contact', '#contact'],
];

export const NotFound: React.FC = () => {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const homePath = '/';

  useEffect(() => {
    setPhotoUrl(localStorage.getItem('lk_avatar_img'));
  }, []);

  return (
    <main className="not-found-layout">
      <div className="notfound-shell">
        <header className="notfound-header">
          <a className="brand-mark" href={`${homePath}#home`} aria-label="Home">LC</a>
          <nav className="notfound-nav" aria-label="Main navigation">
            {links.map(([label, anchor]) => <a key={label} href={`${homePath}${anchor}`}>{label}</a>)}
          </nav>
          <a className="btn-orange notfound-talk" href={`${homePath}#contact`}>Let’s Talk <ArrowRight size={14}/></a>
        </header>

        <section className="notfound-hero">
          <div className="notfound-copy">
            <span className="notfound-doodle notfound-doodle-one" aria-hidden="true">⌒</span>
            <span className="notfound-doodle notfound-doodle-two" aria-hidden="true">⌁</span>
            <div className="notfound-number">404</div>
            <h1>Oops! Page Not Found</h1>
            <p>The page you’re looking for doesn’t exist or has been moved.</p>
            <a href={homePath} className="btn-orange notfound-home">Go Home <ArrowRight size={15}/></a>
          </div>

          <div className="notfound-art">
            <div className="notfound-speech">Lost?</div>
            <Sparkles className="notfound-sparkle notfound-sparkle-one" size={24}/>
            <Sparkles className="notfound-sparkle notfound-sparkle-two" size={16}/>
            <div className="notfound-portrait">
              <img src={photoUrl || '/assets/developer-portrait.svg'} alt="Illustrated portrait of Lakshmi Chandrakala"/>
            </div>
            <Leaf className="notfound-leaf" size={64}/>
            <span className="notfound-ground" aria-hidden="true"/>
          </div>
        </section>
      </div>
    </main>
  );
};
