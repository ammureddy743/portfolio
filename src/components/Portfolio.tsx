import React, { useState } from 'react';
import { Project } from '../types';
import { playSfx } from '../utils/sound';
import { useInView } from '../hooks/useInView';

interface PortfolioProps {
  onOpenProject: (project: Project) => void;
}

export const portfolioProjects: Project[] = [
  {
    id: 'team-connect-web',
    category: 'web',
    badge: 'The Team C',
    tag: 'Flagship Web Application',
    title: 'Team Connect Website',
    subtitle: 'Responsive web application',
    image: '/assets/project-team-connect-web.jpg',
    githubUrl: 'https://github.com/ammureddy743',
    description: 'Contributed to frontend development for the Team Connect web application. Engineered responsive interfaces, reusable UI component hierarchies, and layout improvements with React.js, Tailwind CSS, and Vite.',
    technologies: ['React.js', 'Tailwind CSS', 'Vite', 'Responsive Layouts'],
    metrics: [
      { label: 'Bundle Optimization', val: '< 150ms load' },
      { label: 'Component Reusability', val: '40+ Modular Blocks' },
      { label: 'Screen Support', val: 'Mobile to 4K Ultrawide' }
    ],
    highlights: [
      'Built dynamic dashboard views with React functional components and custom hooks.',
      'Structured modular utility classes with Tailwind CSS ensuring clean design consistency.',
      'Implemented fast hot-module replacement and bundle building with Vite.',
      'Collaborated in Agile sprints, reviewing pull requests and optimizing performance.'
    ],
    buttonText: 'Interactive Deep Dive',
  },
  {
    id: 'team-connect-mobile',
    category: 'mobile',
    badge: 'The Team C',
    tag: 'Cross-Platform Native App',
    title: 'Team Connect Mobile',
    subtitle: 'Cross-platform mobile app',
    image: '/assets/project-team-connect-mobile.jpg',
    githubUrl: 'https://github.com/ammureddy743',
    description: 'Contributed to mobile application UI development for iOS & Android using React Native and TypeScript. Built gesture-friendly components, modular screens, and optimized mobile usability.',
    technologies: ['React Native', 'TypeScript', 'Mobile Gestures', 'Cross-Platform'],
    metrics: [
      { label: 'Platforms', val: 'iOS & Android' },
      { label: 'Type Safety', val: '100% TypeScript' },
      { label: 'UI Frame Rate', val: '60 FPS Smooth' }
    ],
    highlights: [
      'Developed touch-optimized navigation, modal bottom-sheets, and fluid tab bars.',
      'Leveraged TypeScript interfaces for strict type validation across props and API payloads.',
      'Optimized list rendering using FlatList performance best practices to eliminate frame drops.',
      'Fine-tuned layouts across varying device viewports and safe areas.'
    ],
    buttonText: 'Mobile Simulator',
  },
  {
    id: 'fittrack-platform',
    category: 'fullstack',
    badge: 'Full-Stack App',
    tag: 'Full-Stack Fitness Ecosystem',
    title: 'FitTrack Health Platform',
    subtitle: 'Fitness tracking platform',
    image: '/assets/project-fittrack.jpg',
    githubUrl: 'https://github.com/ammureddy743',
    description: 'An interactive workout tracking and fitness analytics platform powered by a Python Flask REST backend, SQLite storage, and a modular React frontend.',
    technologies: ['Python', 'Flask', 'React.js', 'REST APIs'],
    metrics: [
      { label: 'Backend API', val: 'Python Flask REST' },
      { label: 'Database', val: 'SQLite / ORM' },
      { label: 'Frontend', val: 'React Component Hierarchy' }
    ],
    highlights: [
      'Architected clean RESTful endpoints in Flask to handle user fitness profiles and workout logs.',
      'Designed modular React dashboard with visual statistics and goal tracking.',
      'Created interactive calorie and body-mass calculator widget.'
    ],
    buttonText: 'Try Hydration Calculator',
  },
  {
    id: 'qtrans-translation',
    category: 'fullstack',
    badge: 'NLP Engine',
    tag: 'Academic Translation Tool',
    title: 'QTrans Question Translator',
    subtitle: 'Academic translation tool',
    image: '/assets/project-qtrans.jpg',
    githubUrl: 'https://github.com/ammureddy743',
    description: 'Translates institutional examination question papers into multiple regional languages using Python, Django, SQLite, and NLP translation engines while preserving academic formatting.',
    technologies: ['Python', 'Django', 'SQLite', 'NLP Libraries'],
    metrics: [
      { label: 'Language Engines', val: 'Regional & International' },
      { label: 'Backend Platform', val: 'Python Django' },
      { label: 'Database', val: 'SQLite' }
    ],
    highlights: [
      'Engineered dynamic text parsing algorithms preserving formulas and numbering schemes.',
      'Integrated translation libraries with fallback error-handling for uninterrupted processing.',
      'Designed intuitive faculty upload portal with instant preview before export.'
    ],
    buttonText: 'Test Live Translator',
  },
];

export const Portfolio: React.FC<PortfolioProps> = ({ onOpenProject }) => {
  const [filter, setFilter] = useState<'all' | 'web' | 'mobile' | 'fullstack' | 'others'>('all');
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.12 });

  const filteredProjects = portfolioProjects.filter(
    (p) => filter === 'all' ? p.id !== 'qtrans-translation' : filter === 'others' ? p.id === 'qtrans-translation' : p.category === filter
  );

  return (
    <section ref={sectionRef} id="portfolio" className="projects-screen px-6 sm:px-10 lg:px-16 py-20 border-b border-zinc-800/60">
      <svg className="projects-art" viewBox="0 0 420 520" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="projWave1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8E5D3F" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#C9A38A" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="projWave2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B88B6A" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#EBD6C4" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <circle cx="295" cy="240" r="145" fill="#F5E1CF" fillOpacity="0.6" />
        <path d="M210 150 C255 215, 295 290, 420 355 L420 520 L295 520 C275 410, 245 265, 210 150 Z" fill="url(#projWave1)" />
        <path d="M285 205 C325 255, 365 300, 420 330 L420 470 C360 410, 325 315, 285 205 Z" fill="url(#projWave2)" />
        <path d="M125 186 L128 195 L137 198 L128 201 L125 210 L122 201 L113 198 L122 195 Z" fill="#8E5D3F" />
        <path d="M250 86 L252 91 L257 93 L252 95 L250 100 L248 95 L243 93 L248 91 Z" fill="#D5B398" />
      </svg>
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className={`projects-heading reveal ${inView ? 'is-visible' : ''}`}>
          <span className="projects-eyebrow">My Projects</span>
          <h2>Some of my<br/>Featured Works</h2>
          <p>Here are a few projects I’ve worked on, where I turn ideas into interactive digital experiences.</p>
        </div>
        <div className="projects-doodle" aria-hidden="true">Build<br/>Better ♡</div>

        {/* Category Filters */}
        <div className={`project-filters reveal ${inView ? 'is-visible' : ''}`} style={{ '--stagger': 1 } as React.CSSProperties}>
          {(['all', 'web', 'mobile', 'fullstack', 'others'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => { playSfx('click'); setFilter(cat); }}
              className={`project-filter ${filter === cat ? 'selected' : ''}`}
            >
              {cat === 'all' ? 'All' : cat === 'web' ? 'Web Apps' : cat === 'mobile' ? 'UI/UX' : cat === 'fullstack' ? 'Full Stack' : 'Others'}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article
              key={`${filter}-${project.id}`}
              className={`project-card figma-card ${project.id} ${inView ? 'project-card-animate' : 'opacity-0'}`}
              style={{ '--stagger': index } as React.CSSProperties}
            >
              <div className="project-thumb">
                <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
              </div>
              <div className="project-card-header">
                <div className="project-card-copy">
                  <h3>{project.title}</h3>
                  <p>{project.subtitle || project.tag}</p>
                </div>
                <span className="project-badge-dot" aria-hidden="true"><i /></span>
              </div>
              <div className="project-card-actions">
                <button
                  type="button"
                  onClick={() => { playSfx('click'); onOpenProject(project); }}
                  className="project-detail-link"
                >
                  Live Demo <span aria-hidden="true">↗</span>
                </button>
                <span className="project-action-divider" aria-hidden="true" />
                <a
                  href={project.githubUrl || 'https://github.com/ammureddy743'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('click')}
                  className="project-detail-link"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

