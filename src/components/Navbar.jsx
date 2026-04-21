import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home',      href: '#home' },
  { label: 'Content',   href: '#content' },
  { label: 'Collabs',   href: '#collabs' },
  { label: 'About',     href: '#about' },
  { label: 'Services',  href: '#services' },
];

function AEPLogo() {
  return (
    <a href="#home" className="flex items-center gap-3 group">
      {/* Badge */}
      <div className="aep-badge transition-transform duration-300 group-hover:scale-105">
        AEP
      </div>
      {/* Text */}
      <div className="leading-none">
        <div
          className="font-display font-semibold text-base tracking-wide"
          style={{ color: '#F0EDE8', letterSpacing: '0.03em' }}
        >
          Ayesha Eats
        </div>
        <div
          className="font-body text-[10px] font-medium tracking-[3px] uppercase"
          style={{ color: '#6B6358' }}
        >
          Pune
        </div>
      </div>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          padding: scrolled ? '14px 0' : '22px 0',
          background: scrolled ? 'rgba(8,8,8,0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <AEPLogo />

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative font-body text-sm font-medium transition-colors duration-200 group"
                style={{ color: '#6B6358' }}
                onMouseEnter={e => (e.target.style.color = '#F0EDE8')}
                onMouseLeave={e => (e.target.style.color = '#6B6358')}
              >
                {link.label}
                <span
                  className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{ background: '#C4365A' }}
                />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-sm font-body font-semibold text-sm transition-all duration-300 hover:opacity-90"
              style={{
                background: '#C4365A',
                color: '#F0EDE8',
                letterSpacing: '0.02em',
              }}
            >
              Work With Me
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="block h-px w-6"
                style={{ background: '#F0EDE8' }}
                animate={
                  menuOpen
                    ? i === 0 ? { rotate: 45, y: 8 }
                    : i === 1 ? { opacity: 0 }
                    : { rotate: -45, y: -8 }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ background: 'rgba(8,8,8,0.98)', backdropFilter: 'blur(24px)' }}
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-5 right-5 font-body text-3xl"
              style={{ color: '#6B6358' }}
            >
              ×
            </button>

            {/* AEP badge centered */}
            <div className="aep-badge mb-10 w-14 h-14 text-xl rounded-2xl">AEP</div>

            <div className="flex flex-col items-center gap-7">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => setMenuOpen(false)}
                  className="font-display font-light text-4xl italic"
                  style={{ color: '#F0EDE8', letterSpacing: '-0.02em' }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setMenuOpen(false)}
                className="mt-4 px-8 py-3 font-body font-semibold text-sm"
                style={{ background: '#C4365A', color: '#F0EDE8', borderRadius: '2px' }}
              >
                Work With Me
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile sticky bottom CTA */}
      <motion.a
        href="#contact"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1.8, type: 'spring', stiffness: 180 }}
        className="md:hidden fixed bottom-4 left-4 right-4 z-50 py-3.5 font-body font-semibold text-sm text-center"
        style={{
          background: '#C4365A',
          color: '#F0EDE8',
          borderRadius: '4px',
          boxShadow: '0 8px 32px rgba(196,54,90,0.4)',
          letterSpacing: '0.05em',
        }}
      >
        Work With Me
      </motion.a>
    </>
  );
}
