import React, { useState, useEffect } from 'react';
import { Project } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { Journey } from './components/Journey';
import { Blog } from './components/Blog';
import { NotFound } from './components/NotFound';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  const path = window.location.pathname;
  const isKnownPath = path === '/' || path === '/index.html';

  // Initialize theme & subtle scroll parallax variable
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--scroll-y', `${window.scrollY}px`);
        rafId = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((curr) => (curr?.message === message ? null : curr));
    }, 3200);
  };

  if (!isKnownPath) return <div className="page-fade"><NotFound /></div>;

  return (
    <div className="page-fade relative min-h-screen bg-[var(--bg-body)] text-[var(--text-primary)] selection:bg-orange-500 selection:text-white transition-colors duration-200">
      
      {/* Background Ambient Mesh Orbs */}
      <div className="bg-mesh-container">
        <div className="bg-mesh bg-mesh-orange"></div>
        <div className="bg-mesh bg-mesh-amber"></div>
      </div>

      {/* Main Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="relative z-10 portfolio-mosaic">
        <Hero
          onContactClick={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <About />
        <Portfolio onOpenProject={(proj) => setSelectedProject(proj)} />
        <Services />
        <Journey />
        <Blog />
        <Contact onNotify={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Simulator Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Toast Notification Container */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div
            className={`px-4 py-3 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2 border ${
              toast.type === 'success'
                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/40'
                : toast.type === 'error'
                ? 'bg-rose-950/90 text-rose-300 border-rose-500/40'
                : 'bg-zinc-900/90 text-zinc-200 border-zinc-700'
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}

    </div>
  );
};

