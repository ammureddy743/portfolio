import React, { useState } from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const posts = [
  {
    category: 'Nov 25, 2025',
    title: 'Top 10 React Tips for Developers',
    summary: 'Practical habits for building clearer, reusable React interfaces.',
    more: 'Keep components focused, give state a clear owner, and extract repeated UI into reusable pieces. Use descriptive names, handle loading and empty states, and make small components easy to test and revisit.',
    visual: 'workspace',
  },
  {
    category: 'Nov 20, 2025',
    title: 'How AI Is Changing Web Development',
    summary: 'A look at how AI tools are becoming part of everyday frontend work.',
    more: 'AI can help explore ideas, explain unfamiliar code, and speed up routine tasks. Good results still depend on clear requirements, careful review, and the developer’s judgement about accessibility, security, and user needs.',
    visual: 'robot',
  },
  {
    category: 'Design notes',
    title: 'A simple checklist for responsive interfaces',
    summary: 'Layout, readable type, touch targets, and testing at different screen sizes.',
    more: 'Check narrow, medium, and wide screens; allow text to wrap; keep controls comfortable to tap; and test forms and navigation on a phone before calling a layout finished.',
    visual: 'responsive',
  },
];

export const Blog: React.FC = () => {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.14 });
  const visiblePosts = showAll ? posts : posts.slice(0, 2);

  return (
    <section ref={sectionRef} id="blog" className="blog-screen px-6 sm:px-10 lg:px-16 py-20 border-b border-zinc-800/60">
      <div className="blog-screen-inner">
        <div className={`blog-intro reveal ${inView ? 'is-visible' : ''}`}>
          <span className="blog-eyebrow">My Blog</span>
          <h2>Thoughts, Ideas<br/>&amp; Tutorials</h2>
          <p>Explore my latest articles on web development, design and tech trends.</p>
          <button type="button" className="btn-orange blog-all-posts" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show Featured' : 'View All Posts'} <ArrowRight size={15}/>
          </button>
        </div>
        <div className={`blog-cards ${showAll ? 'show-all' : ''}`}>
          {visiblePosts.map((post, index) => (
            <article
              key={post.title}
              className={`blog-card figma-card reveal ${inView ? 'is-visible' : ''}`}
              style={{ '--stagger': index + 1 } as React.CSSProperties}
            >
              <div className={`blog-thumbnail blog-thumbnail-${post.visual}`} aria-hidden="true">
                {post.visual === 'robot' ? <span>🤖</span> : <span>{post.visual === 'workspace' ? '</>' : 'UI'}</span>}
              </div>
              <div className="blog-card-meta"><CalendarDays size={10}/>{post.category}</div>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
              {expanded === index && <p className="blog-more-copy">{post.more}</p>}
              <button className="blog-read-more" type="button" aria-expanded={expanded === index} onClick={() => setExpanded(expanded === index ? null : index)}>
                {expanded === index ? 'Read Less' : 'Read More'} <ArrowRight size={12}/>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
