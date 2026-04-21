import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });
  const [form, setForm] = useState({ name: '', business: '', message: '' });
  const [sent, setSent] = useState(false);

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const onSubmit = e => { e.preventDefault(); setSent(true); };

  return (
    <section id="contact" ref={ref} className="py-20" style={{ background: '#080808' }}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-tag mb-5">Book a Collab</div>
          <h2
            className="font-display font-light text-4xl sm:text-5xl leading-tight mb-4"
            style={{ color: '#F0EDE8', letterSpacing: '-0.02em' }}
          >
            Let's make your brand<br />
            <em style={{ color: '#C4365A', fontStyle: 'italic' }}>Pune's next obsession.</em>
          </h2>
          <p className="font-body text-sm max-w-md mx-auto" style={{ color: '#6B6358', lineHeight: 1.8 }}>
            Fill out the form or drop a WhatsApp message. I usually respond within 2–4 hours!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-2 space-y-4"
          >
            {/* WhatsApp */}
            <a
              href="https://wa.me/919876543210?text=Hi%20Ayesha!%20I'd%20love%20to%20collab."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 w-full p-5 transition-opacity duration-200 hover:opacity-90"
              style={{
                background: '#1A2E1F',
                border: '1px solid rgba(37,211,102,0.2)',
                borderRadius: '4px',
              }}
            >
              <span className="text-3xl">💬</span>
              <div>
                <div className="font-body font-semibold text-sm" style={{ color: '#F0EDE8' }}>
                  WhatsApp Me
                </div>
                <div className="font-body text-xs" style={{ color: '#6B6358' }}>
                  Fastest response guaranteed
                </div>
              </div>
              <span className="ml-auto font-body text-sm" style={{ color: '#6B6358' }}>→</span>
            </a>

            {/* Info rows */}
            {[
              { icon: '📧', label: 'Email', value: 'hello@ayeshaeats.in' },
              { icon: '📸', label: 'Instagram', value: '@ayesha.eatspune' },
              { icon: '📍', label: 'Based in', value: 'Pune, Maharashtra' },
            ].map(item => (
              <div
                key={item.label}
                className="flex items-center gap-4 p-4"
                style={{
                  background: '#111111',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '4px',
                }}
              >
                <span className="text-lg">{item.icon}</span>
                <div>
                  <div className="font-body text-[10px] tracking-[2px] uppercase mb-0.5" style={{ color: '#6B6358' }}>
                    {item.label}
                  </div>
                  <div className="font-body text-sm" style={{ color: '#F0EDE8' }}>{item.value}</div>
                </div>
              </div>
            ))}

            {/* Response time */}
            <div
              className="p-5 text-center"
              style={{
                background: '#111111',
                border: '1px solid rgba(196,54,90,0.15)',
                borderRadius: '4px',
              }}
            >
              <div className="font-body text-[10px] tracking-[3px] uppercase mb-2" style={{ color: '#6B6358' }}>
                Avg. Response
              </div>
              <div
                className="font-display text-3xl font-semibold"
                style={{ color: '#C4365A' }}
              >
                2–4 hrs
              </div>
              <div className="font-body text-xs mt-1" style={{ color: '#6B6358' }}>Mon–Sat · 10am–8pm IST</div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="md:col-span-3"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12"
                style={{
                  background: '#111111',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '4px',
                }}
              >
                <div className="text-5xl mb-5">🎉</div>
                <h3
                  className="font-display font-light text-2xl italic mb-2"
                  style={{ color: '#F0EDE8' }}
                >
                  Message received!
                </h3>
                <p className="font-body text-sm" style={{ color: '#6B6358' }}>
                  I'll be in touch soon. Follow me on Instagram for daily food content in the meantime!
                </p>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 px-6 py-2.5 font-body font-semibold text-xs tracking-widest uppercase"
                  style={{
                    background: '#C4365A',
                    color: '#F0EDE8',
                    borderRadius: '2px',
                  }}
                >
                  📸 Follow on Instagram
                </a>
              </motion.div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="p-7 space-y-5"
                style={{
                  background: '#111111',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '4px',
                }}
              >
                {[
                  { name: 'name',     label: 'Your Name',       placeholder: 'Priya Sharma' },
                  { name: 'business', label: 'Business Name',   placeholder: 'The Mango Leaf Café' },
                ].map(field => (
                  <div key={field.name}>
                    <label
                      className="block font-body text-[10px] font-semibold tracking-[3px] uppercase mb-2"
                      style={{ color: '#6B6358' }}
                    >
                      {field.label} *
                    </label>
                    <input
                      type="text"
                      name={field.name}
                      required
                      value={form[field.name]}
                      onChange={onChange}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 font-body text-sm outline-none transition-all"
                      style={{
                        background: '#181818',
                        border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '2px',
                        color: '#F0EDE8',
                      }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(196,54,90,0.5)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')}
                    />
                  </div>
                ))}

                <div>
                  <label
                    className="block font-body text-[10px] font-semibold tracking-[3px] uppercase mb-2"
                    style={{ color: '#6B6358' }}
                  >
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={onChange}
                    placeholder="Tell me about your brand, the collaboration you have in mind, and your budget range..."
                    className="w-full px-4 py-3 font-body text-sm outline-none resize-none transition-all"
                    style={{
                      background: '#181818',
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: '2px',
                      color: '#F0EDE8',
                    }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(196,54,90,0.5)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 font-body font-semibold text-sm tracking-wider uppercase transition-opacity hover:opacity-90"
                  style={{
                    background: '#C4365A',
                    color: '#F0EDE8',
                    borderRadius: '2px',
                    letterSpacing: '0.08em',
                  }}
                >
                  Send Collab Request →
                </button>

                <p className="font-body text-xs text-center" style={{ color: '#6B6358' }}>
                  Prefer Instagram? DM me at{' '}
                  <span style={{ color: '#C4365A' }}>@ayesha.eatspune</span>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
