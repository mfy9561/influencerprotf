import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { services } from '../data/dummyData';

export default function Services() {
  const [hovered, setHovered] = useState(null);
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section id="services" ref={ref} className="py-20" style={{ background: '#111111' }}>
      <div className="divider-line mb-0" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
        >
          <div>
            <div className="section-tag mb-4">What I Offer</div>
            <h2
              className="font-display font-light text-4xl sm:text-5xl leading-tight"
              style={{ color: '#F0EDE8', letterSpacing: '-0.02em' }}
            >
              Collaboration<br />
              <em style={{ color: '#C4365A', fontStyle: 'italic' }}>packages.</em>
            </h2>
          </div>
          <p className="font-body text-sm max-w-xs" style={{ color: '#6B6358', lineHeight: 1.8 }}>
            Every package is built around one goal — making your brand the talk of Pune.
          </p>
        </motion.div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
              className="p-8 flex flex-col gap-5 transition-colors duration-300"
              style={{
                background: hovered === service.id ? '#181818' : '#111111',
              }}
            >
              {/* Icon */}
              <div className="text-2xl">{service.icon}</div>

              {/* Title */}
              <div>
                <h3 className="font-body font-semibold text-base mb-1" style={{ color: '#F0EDE8' }}>
                  {service.title}
                </h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: '#6B6358' }}>
                  {service.description}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 font-body text-xs" style={{ color: '#6B6358' }}>
                    <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#C4365A' }} />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Price + CTA */}
              <div
                className="flex items-center justify-between pt-5 mt-auto"
                style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
              >
                <span className="font-display text-lg font-semibold" style={{ color: '#C9A96E' }}>
                  {service.price}
                </span>
                <a
                  href="#contact"
                  className="font-body text-xs font-semibold tracking-wider uppercase px-4 py-2 transition-all duration-200"
                  style={{
                    background: hovered === service.id ? '#C4365A' : 'transparent',
                    color: hovered === service.id ? '#F0EDE8' : '#6B6358',
                    border: '1px solid',
                    borderColor: hovered === service.id ? '#C4365A' : 'rgba(255,255,255,0.1)',
                    borderRadius: '2px',
                  }}
                >
                  Book →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <p className="font-body text-xs" style={{ color: '#6B6358' }}>
            Need something custom?{' '}
            <a href="#contact" style={{ color: '#C4365A' }} className="hover:underline">
              Let's talk →
            </a>
          </p>
        </motion.div>
      </div>
      <div className="divider-line mt-16" />
    </section>
  );
}
