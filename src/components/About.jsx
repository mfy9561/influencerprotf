import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { milestones } from '../data/dummyData';

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });
  return (
    <section id="about" ref={ref} className="py-20" style={{ background: '#080808' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              className="overflow-hidden"
              style={{ borderRadius: '4px', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <img
                src="https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=600&h=750&fit=crop&crop=face"
                alt="Ayesha"
                className="w-full h-[420px] sm:h-[520px] object-cover food-img"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, transparent 55%, rgba(8,8,8,0.95) 100%)',
                }}
              />
              <div className="absolute bottom-6 left-6 right-6">
                <div
                  className="font-display text-2xl font-light italic"
                  style={{ color: '#F0EDE8' }}
                >
                  "Food is my language.<br />Pune is my canvas."
                </div>
              </div>
            </div>

            {/* Award badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute -right-4 top-8 glass-dark px-4 py-3"
              style={{ borderRadius: '4px' }}
            >
              <div className="font-body text-[10px] uppercase tracking-[3px] mb-1" style={{ color: '#6B6358' }}>
                Featured In
              </div>
              <div className="font-display text-sm font-semibold" style={{ color: '#C9A96E' }}>
                Pune Mirror
              </div>
              <div className="font-body text-[10px]" style={{ color: '#6B6358' }}>
                Times Food Awards '23
              </div>
            </motion.div>
          </motion.div>

          {/* Right text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="section-tag mb-5">About Me</div>
              <h2
                className="font-display font-light text-4xl sm:text-5xl leading-tight mb-6"
                style={{ color: '#F0EDE8', letterSpacing: '-0.02em' }}
              >
                Just a Pune girl who<br />
                <em style={{ color: '#C4365A', fontStyle: 'italic' }}>fell in love with food</em><br />
                and storytelling.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="space-y-4 mb-10"
              style={{ color: '#6B6358' }}
            >
              <p className="font-body text-sm leading-relaxed">
                Hey! I'm <span style={{ color: '#F0EDE8' }}>Ayesha Khan</span> — I started posting food stories just to remember my favourite spots, and accidentally built a community of <span style={{ color: '#F0EDE8' }}>142,000+ fellow foodies</span> across Pune.
              </p>
              <p className="font-body text-sm leading-relaxed">
                I believe every local café has a soul, every dish has a backstory, and every shop owner has a dream worth amplifying. My content bridges the gap between incredible local businesses and the audience they deserve.
              </p>
              <p className="font-body text-sm leading-relaxed">
                When I collab with a brand, I don't post — I <span style={{ color: '#F0EDE8' }}>tell their story</span>. That's the difference between 3% and 8.4% engagement.
              </p>
            </motion.div>

            {/* Journey */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <p
                className="font-body text-[10px] font-semibold tracking-[4px] uppercase mb-5"
                style={{ color: '#C9A96E' }}
              >
                The Journey
              </p>
              <div className="space-y-4">
                {milestones.map((m, i) => (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.07 }}
                    className="flex items-center gap-5"
                  >
                    <div
                      className="font-body text-xs font-semibold w-10 flex-shrink-0"
                      style={{ color: '#C4365A' }}
                    >
                      {m.year}
                    </div>
                    <div className="w-4 h-px flex-shrink-0" style={{ background: 'rgba(255,255,255,0.1)' }} />
                    <p className="font-body text-sm" style={{ color: '#6B6358' }}>{m.event}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Why work with me */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-10 p-5"
              style={{
                background: '#111111',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '4px',
              }}
            >
              <p className="font-body text-xs font-semibold tracking-[3px] uppercase mb-4" style={{ color: '#C9A96E' }}>
                Why brands choose me
              </p>
              {[
                'Hyper-local Pune audience — zero bought followers',
                '8.4% engagement — 3× the industry average',
                'Content that feels genuine, not sponsored',
                'Fast turnaround & smooth communication',
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-3 mb-2.5 last:mb-0">
                  <div className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#C4365A' }} />
                  <p className="font-body text-sm" style={{ color: '#6B6358' }}>{point}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
