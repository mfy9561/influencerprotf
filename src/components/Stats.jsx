import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { stats } from '../data/dummyData';

function AnimatedNumber({ value, suffix, started }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!started) return;
    const duration = 1600;
    const start = performance.now();
    const raf = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.floor(ease * value));
      if (p < 1) requestAnimationFrame(raf);
      else setDisplay(value);
    };
    requestAnimationFrame(raf);
  }, [started, value]);

  const fmt = display >= 1000000
    ? `${(display/1000000).toFixed(1)}M`
    : display >= 1000
    ? `${(display/1000).toFixed(0)}K`
    : display;
  return <span>{fmt}{suffix}</span>;
}

export default function Stats() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section ref={ref} className="py-20" style={{ background: '#111111' }}>
      <div className="divider-line mb-0" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16 pt-16"
        >
          <div>
            <div className="section-tag mb-4">The Numbers</div>
            <h2
              className="font-display font-light text-4xl sm:text-5xl leading-tight"
              style={{ color: '#F0EDE8', letterSpacing: '-0.02em' }}
            >
              Real reach.<br />
              <em style={{ color: '#C4365A', fontStyle: 'italic' }}>Real results.</em>
            </h2>
          </div>
          <p className="font-body text-sm max-w-xs" style={{ color: '#6B6358', lineHeight: 1.7 }}>
            These aren't inflated numbers. Every follower is a real Puneri food lover 
            who trusts my recommendations.
          </p>
        </motion.div>

        {/* Stat grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-8 flex flex-col gap-3"
              style={{ background: '#111111' }}
            >
              <div className="text-2xl">{stat.icon}</div>
              <div
                className="font-display font-semibold leading-none"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#F0EDE8' }}
              >
                <AnimatedNumber value={stat.value} suffix={stat.suffix} started={inView} />
              </div>
              <div className="font-body text-sm" style={{ color: '#6B6358' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Platform row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-4 mt-8"
        >
          {[
            { name: 'Instagram', value: '142K followers', icon: '📸' },
            { name: 'YouTube',   value: '28K subscribers', icon: '▶️' },
            { name: 'Zomato',   value: '4.8★ reviewer',  icon: '⭐' },
          ].map((ch) => (
            <div
              key={ch.name}
              className="flex items-center gap-3 px-5 py-3"
              style={{
                background: '#181818',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '4px',
              }}
            >
              <span>{ch.icon}</span>
              <span className="font-body text-sm font-medium" style={{ color: '#F0EDE8' }}>{ch.name}</span>
              <span className="font-body text-xs" style={{ color: '#6B6358' }}>{ch.value}</span>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="divider-line mt-16" />
    </section>
  );
}
