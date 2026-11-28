import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { playSfx } from '../utils/sound';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Experience' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      setScrolled(window.scrollY > 16);
      const scrollPos = window.scrollY + 130;
      for (const { id } of navLinks) {
        const section = document.getElementById(id);
        if (section && scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  const navigate = (id: string) => {
    playSfx('click');
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`floating-nav-wrap fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="floating-nav pointer-events-auto max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <button type="button" onClick={() => navigate('home')} className="brand-mark" aria-label="Go to home">
          LC
        </button>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => navigate(id)}
              className={`nav-link ${activeSection === id ? 'active' : ''}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right: Let's Talk CTA */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigate('contact');
            }}
            className="btn-orange nav-cta hidden sm:inline-flex items-center gap-2 text-xs py-2.5 px-5"
          >
            <span>Let’s Talk</span>
            <ArrowRight size={14} className="nav-cta-arrow" />
          </a>
          <button
            type="button"
            className="md:hidden mobile-menu-toggle"
            onClick={() => {
              playSfx('click');
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Dropdown */}
      <div className={`mobile-nav-menu pointer-events-auto max-w-6xl mx-auto md:hidden ${mobileMenuOpen ? 'is-open' : ''}`} aria-hidden={!mobileMenuOpen}>
        {navLinks.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => navigate(id)}
            className={activeSection === id ? 'active' : ''}
          >
            {label}
          </button>
        ))}
        <a
          href="#contact"
          className="btn-orange nav-cta inline-flex justify-center items-center gap-2 mt-2"
          onClick={(e) => {
            e.preventDefault();
            navigate('contact');
          }}
        >
          <span>Let’s Talk</span>
          <ArrowRight size={14} className="nav-cta-arrow" />
        </a>
      </div>
    </nav>
  );
};
