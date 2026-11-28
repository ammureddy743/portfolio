import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { playSfx } from '../utils/sound';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      const scrollPos = window.scrollY + 120;
      for (const { id } of navLinks) {
        const section = document.getElementById(id);
        if (section && scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  const navigate = (id: string) => {
    playSfx('click');
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg-body)]/95 backdrop-blur border-b border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-5">
        <button type="button" onClick={() => navigate('home')} className="brand-mark" aria-label="Go to home">LC</button>
        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {navLinks.map(({ id, label }) => (
            <button key={id} type="button" onClick={() => navigate(id)} className={`nav-link ${activeSection === id ? 'active' : ''}`}>
              {label}
            </button>
          ))}
        </div>
        <a href="#contact" onClick={() => playSfx('click')} className="btn-orange hidden sm:inline-flex items-center gap-2 text-xs py-2.5 px-4">
          Let’s Talk <ArrowRight size={14}/>
        </a>
        <button type="button" className="md:hidden mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}>
          {mobileMenuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
      </div>
      {mobileMenuOpen && <div className="mobile-nav-menu md:hidden">
        {navLinks.map(({ id, label }) => <button key={id} onClick={() => navigate(id)}>{label}</button>)}
        <a href="#contact" className="btn-orange inline-flex justify-center mt-2" onClick={() => setMobileMenuOpen(false)}>Let’s Talk <ArrowRight size={14}/></a>
      </div>}
    </nav>
  );
};
