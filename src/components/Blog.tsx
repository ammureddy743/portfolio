import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const posts = [
  {
    category: 'Frontend',
    title: 'Small habits that make React projects easier to maintain',
    summary: 'A practical look at reusable components, clear naming, and keeping UI code approachable as a project grows.',
    more: 'I start by giving each component one clear purpose, keeping repeated interface patterns reusable, and choosing names that explain intent. These small decisions make it easier to revisit a feature, fix a bug, or work with teammates later.',
  },
  {
    category: 'Responsive design',
    title: 'A simple checklist for responsive interfaces',
    summary: 'How I think through layouts, touch targets, readable type, and testing screens at different sizes.',
    more: 'I check layouts at narrow, medium, and wide widths; make sure content can wrap naturally; keep buttons comfortable to tap; and verify that forms and navigation still work on a phone. Responsive design is a behavior to test, not just a breakpoint.',
  },
  {
    category: 'Learning notes',
    title: 'What building for web and mobile has taught me',
    summary: 'A few lessons from working across React web interfaces and React Native screens.',
    more: 'The same fundamentals matter in both places: clear hierarchy, predictable states, and thoughtful feedback. Mobile work also reminds me to design for touch and smaller screens from the start, while web projects make accessibility and browser behavior especially visible.',
  },
];

export const Blog: React.FC = () => {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="blog" className="px-6 sm:px-10 lg:px-16 py-20 border-b border-zinc-800/60">
      <div className="max-w-7xl mx-auto">
        <header className="max-w-2xl mb-10">
          <span className="text-orange-500 font-bold text-xs uppercase tracking-widest">Notes &amp; Tutorials</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Thoughts, ideas &amp; tutorials</h2>
          <p className="text-zinc-400 mt-3">Short notes on frontend development, responsive design, and what I’m learning.</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((post, index) => (
            <article key={post.title} className="figma-card flex flex-col">
              <div aria-hidden="true" className={`blog-thumbnail blog-thumbnail-${index} mb-5`}>
                <span>{index === 0 ? 'UI' : index === 1 ? 'Aa' : '</>'}</span>
              </div>
              <span className="text-xs font-semibold text-orange-500 mb-2">{post.category}</span>
              <h3 className="text-lg font-bold text-white leading-snug">{post.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed mt-3">{post.summary}</p>
              {expanded === index && <p className="text-sm text-zinc-400 leading-relaxed mt-3">{post.more}</p>}
              <button
                type="button"
                aria-expanded={expanded === index}
                onClick={() => setExpanded(expanded === index ? null : index)}
                className="mt-auto pt-5 flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-400"
              >
                {expanded === index ? 'Show less' : 'Read article'} <ArrowRight size={15} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
