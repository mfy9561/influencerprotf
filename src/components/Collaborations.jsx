import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { testimonials, brands } from '../data/dummyData';

const impacts = [
  { metric: '+40%',  label: 'Avg. Footfall Increase',  icon: '🚶' },
  { metric: '3.8M+', label: 'Monthly Content Reach',    icon: '📡' },
  { metric: '8.4%',  label: 'Engagement Rate',          icon: '📈' },
  { metric: '48hrs', label: 'Avg. Impact Visibility',   icon: '⚡' },
];

export default function Collaborations() {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section id="collabs" ref={ref} className="py-20" style={{ background: '#0E0E0E' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16"
        >
          <div>
            <div className="section-tag mb-4">Brand Collaborations</div>
            <h2
              className="font-display font-light text-4xl sm:text-5xl leading-tight"
              style={{ color: '#F0EDE8', letterSpacing: '-0.02em' }}
            >
              Trusted by<br />
              <em style={{ color: '#C4365A', fontStyle: 'italic' }}>60+ Pune brands.</em>
            </h2>
          </div>
          <p className="font-body text-sm max-w-xs" style={{ color: '#6B6358', lineHeight: 1.8 }}>
            Every collab is a story. Not an ad. My audience knows — and that's why it works.
          </p>
        </motion.div>

        {/* Impact numbers */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px mb-16"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          {impacts.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="p-8"
              style={{ background: '#0E0E0E' }}
            >
              <div className="text-xl mb-4">{item.icon}</div>
              <div
                className="font-display font-semibold text-4xl leading-none mb-2"
                style={{ color: '#F0EDE8' }}
              >
                {item.metric}
              </div>
              <div className="font-body text-xs" style={{ color: '#6B6358' }}>{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-4 mb-14">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="testimonial-card p-6"
              style={{ borderRadius: '4px' }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array(t.stars).fill('').map((_,idx) => (
                  <span key={idx} style={{ color: '#C9A96E', fontSize: '14px' }}>★</span>
                ))}
              </div>
              <p className="font-body text-sm leading-relaxed mb-4" style={{ color: '#6B6358' }}>
                "{t.text}"
              </p>
              {/* Impact badge */}
              <div
                className="inline-block px-3 py-1 font-body text-xs font-semibold mb-5"
                style={{ background: 'rgba(196,54,90,0.12)', color: '#E8527A', borderRadius: '2px' }}
              >
                📈 {t.impact}
              </div>
              {/* Author */}
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-8 h-8 rounded-full object-cover"
                  style={{ border: '1px solid rgba(196,54,90,0.3)' }}
                />
                <div>
                  <div className="font-body font-semibold text-xs" style={{ color: '#F0EDE8' }}>{t.name}</div>
                  <div className="font-body text-[10px]" style={{ color: '#6B6358' }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-2"
        >
          {brands.slice(0, 10).map(brand => (
            <div
              key={brand.name}
              className="flex items-center gap-2 px-4 py-2 font-body text-xs font-medium"
              style={{
                background: '#181818',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '2px',
                color: '#6B6358',
              }}
            >
              {brand.emoji} {brand.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
