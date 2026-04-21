import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { posts } from '../data/dummyData';

const tabs = [
  { id: 'all',        label: 'All',          emoji: '✦' },
  { id: 'food-review',label: 'Food Reviews', emoji: '🍕' },
  { id: 'cafe',       label: 'Cafés',        emoji: '☕' },
  { id: 'local-shop', label: 'Local Shops',  emoji: '🛍️' },
];

function ReelCard({ post, index }) {
  const [hovered, setHovered] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="reel-card"
    >
      <img src={post.image} alt={post.title} className="reel-image" />

      {/* overlay */}
      <div className="reel-overlay">
        {/* category chip */}
        <div
          className="self-start mb-2 px-2 py-0.5 font-body text-[10px] font-semibold tracking-widest uppercase"
          style={{
            background: 'rgba(196,54,90,0.85)',
            color: '#F0EDE8',
            borderRadius: '2px',
          }}
        >
          {post.category}
        </div>

        <p
          className="font-body text-xs sm:text-sm font-medium leading-snug mb-2 line-clamp-2"
          style={{ color: '#F0EDE8' }}
        >
          {post.title}
        </p>

        <div className="flex items-center gap-3">
          <span className="font-body text-[10px]" style={{ color: '#6B6358' }}>
            👁 {post.views}
          </span>
          <span className="font-body text-[10px]" style={{ color: '#6B6358' }}>
            ❤️ {post.likes}
          </span>
        </div>
      </div>

      {/* hover play */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <div
              className="w-11 h-11 flex items-center justify-center"
              style={{
                background: 'rgba(196,54,90,0.9)',
                backdropFilter: 'blur(8px)',
                borderRadius: '50%',
              }}
            >
              <span className="text-white text-base ml-0.5">▶</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ContentShowcase() {
  const [active, setActive] = useState('all');
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const filtered = active === 'all' ? posts : posts.filter(p => p.tag === active);

  return (
    <section id="content" ref={ref} className="py-20" style={{ background: '#080808' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="section-tag mb-4">Content Library</div>
            <h2
              className="font-display font-light text-4xl sm:text-5xl leading-tight"
              style={{ color: '#F0EDE8', letterSpacing: '-0.02em' }}
            >
              The feed you<br />
              <em style={{ color: '#C4365A', fontStyle: 'italic' }}>can't scroll past.</em>
            </h2>
          </div>

          {/* Tab pills */}
          <div className="flex flex-wrap gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className="px-4 py-2 font-body text-xs font-semibold tracking-wider uppercase transition-all duration-200"
                style={{
                  background: active === tab.id ? '#C4365A' : 'transparent',
                  color: active === tab.id ? '#F0EDE8' : '#6B6358',
                  border: active === tab.id ? '1px solid #C4365A' : '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '2px',
                }}
              >
                {tab.emoji} {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1.5 sm:gap-2"
          >
            {filtered.map((post, i) => (
              <ReelCard key={post.id} post={post} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* IG link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-10 flex items-center gap-4"
        >
          <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.06)' }} />
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs font-semibold tracking-[3px] uppercase transition-colors duration-200 flex items-center gap-2"
            style={{ color: '#6B6358' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#F0EDE8')}
            onMouseLeave={e => (e.currentTarget.style.color = '#6B6358')}
          >
            📸 Follow for daily content
          </a>
          <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.06)' }} />
        </motion.div>
      </div>
    </section>
  );
}
