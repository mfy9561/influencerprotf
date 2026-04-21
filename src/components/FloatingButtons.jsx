import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      {/* Floating Instagram */}
      <motion.a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, type: 'spring' }}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 group flex flex-col items-center gap-1.5"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-10 h-10 flex items-center justify-center text-base"
          style={{
            background: 'linear-gradient(145deg, #C4365A, #8C2040)',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(196,54,90,0.35)',
          }}
        >
          📸
        </motion.div>
        <span
          className="font-body text-[9px] tracking-[2px] uppercase opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: '#6B6358' }}
        >
          Follow
        </span>
      </motion.a>

      {/* Scroll to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed right-4 bottom-24 md:bottom-8 z-40 w-9 h-9 flex items-center justify-center font-body text-sm transition-opacity hover:opacity-60"
            style={{
              background: '#181818',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '4px',
              color: '#6B6358',
            }}
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>

      {/* Desktop sticky CTA */}
      <motion.a
        href="#contact"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5 }}
        className="hidden md:flex fixed bottom-8 left-1/2 -translate-x-1/2 z-40 items-center gap-3 px-6 py-3 font-body font-semibold text-xs tracking-[3px] uppercase"
        style={{
          background: '#C4365A',
          color: '#F0EDE8',
          borderRadius: '2px',
          boxShadow: '0 8px 32px rgba(196,54,90,0.35)',
          letterSpacing: '0.1em',
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full bg-white"
          style={{ animation: 'pulse 1.5s ease-in-out infinite' }}
        />
        Book a Collaboration
      </motion.a>
    </>
  );
}
