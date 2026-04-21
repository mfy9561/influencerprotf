import { motion } from 'framer-motion';
import { stats } from '../data/dummyData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end md:items-center overflow-hidden"
      style={{ background: '#080808' }}
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=900&fit=crop"
          alt=""
          className="w-full h-full object-cover food-img"
          style={{ filter: 'brightness(0.28) contrast(1.1) saturate(0.7)' }}
        />
        {/* Gradient vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(8,8,8,0.97) 0%, rgba(8,8,8,0.6) 55%, rgba(8,8,8,0.2) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(8,8,8,1) 0%, rgba(8,8,8,0.5) 40%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full pt-32 pb-20 relative z-10">
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-7"
          >
            <div className="w-6 h-px" style={{ background: '#C4365A' }} />
            <span
              className="font-body text-xs font-semibold tracking-[4px] uppercase"
              style={{ color: '#C9A96E' }}
            >
              Pune's Food Voice
            </span>
          </motion.div>

          {/* Name — editorial large */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-light leading-none mb-4"
            style={{
              fontSize: 'clamp(3.5rem, 9vw, 7rem)',
              color: '#F0EDE8',
              letterSpacing: '-0.02em',
            }}
          >
            Ayesha<br />
            <em
              className="font-display not-italic"
              style={{ color: '#C4365A', fontStyle: 'italic' }}
            >
              Eats Pune.
            </em>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body font-light text-lg sm:text-xl leading-relaxed mb-8 max-w-lg"
            style={{ color: '#6B6358' }}
          >
            Food content creator & local brand storyteller — turning Pune's hidden gems into 
            <span style={{ color: '#F0EDE8' }}> scroll-stopping stories</span> since 2020.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-14"
          >
            <a
              href="#contact"
              className="px-7 py-3.5 font-body font-semibold text-sm transition-all duration-200 hover:opacity-90 hover:translate-y-[-1px]"
              style={{
                background: '#C4365A',
                color: '#F0EDE8',
                borderRadius: '2px',
                letterSpacing: '0.04em',
              }}
            >
              Book a Collaboration
            </a>
            <a
              href="#content"
              className="flex items-center gap-2 font-body text-sm font-medium transition-colors duration-200"
              style={{ color: '#6B6358' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#F0EDE8')}
              onMouseLeave={e => (e.currentTarget.style.color = '#6B6358')}
            >
              View Content
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-x-10 gap-y-4"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div
                  className="font-display font-semibold text-2xl leading-none mb-0.5"
                  style={{ color: '#F0EDE8' }}
                >
                  {stat.value >= 1000000
                    ? `${(stat.value / 1000000).toFixed(1)}M`
                    : stat.value >= 1000
                    ? `${(stat.value / 1000).toFixed(0)}K`
                    : stat.value}
                  {stat.suffix}
                </div>
                <div className="font-body text-xs" style={{ color: '#6B6358' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Right side image card (desktop) */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block"
      >
        <div className="relative w-72 h-[430px]">
          {/* Main portrait */}
          <div
            className="w-full h-full overflow-hidden"
            style={{ borderRadius: '4px', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <img
              src="https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&h=500&fit=crop&crop=face"
              alt="Ayesha"
              className="w-full h-full object-cover food-img"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, transparent 50%, rgba(8,8,8,0.85) 100%)',
              }}
            />
            {/* Name tag inside card */}
            <div className="absolute bottom-5 left-5 right-5">
              <div className="font-display text-xl font-light italic" style={{ color: '#F0EDE8' }}>
                Ayesha Khan
              </div>
              <div className="font-body text-xs tracking-[3px] uppercase mt-0.5" style={{ color: '#C9A96E' }}>
                @ayesha.eatspune
              </div>
            </div>
          </div>

          {/* Floating stat cards */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-14 top-14 glass-dark px-4 py-3"
            style={{ borderRadius: '6px' }}
          >
            <div className="font-body text-[10px] uppercase tracking-widest mb-1" style={{ color: '#6B6358' }}>
              Engagement
            </div>
            <div className="font-display text-2xl font-semibold" style={{ color: '#E8527A' }}>
              8.4%
            </div>
            <div className="font-body text-[10px]" style={{ color: '#6B6358' }}>
              vs 3% avg
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="absolute -right-12 bottom-20 glass-dark px-4 py-3"
            style={{ borderRadius: '6px' }}
          >
            <div className="font-body text-[10px] uppercase tracking-widest mb-1" style={{ color: '#6B6358' }}>
              Brands
            </div>
            <div className="font-display text-2xl font-semibold" style={{ color: '#C9A96E' }}>
              60+
            </div>
            <div className="font-body text-[10px]" style={{ color: '#6B6358' }}>
              Collabs
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-8 hidden md:flex items-center gap-3"
      >
        <motion.div
          animate={{ x: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="w-10 h-px"
          style={{ background: '#C4365A' }}
        />
        <span className="font-body text-xs tracking-[3px] uppercase" style={{ color: '#6B6358' }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
