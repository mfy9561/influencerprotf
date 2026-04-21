export default function Footer() {
  return (
    <footer className="py-10" style={{ background: '#060606', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="aep-badge">AEP</div>
            <div>
              <div className="font-display font-semibold text-sm" style={{ color: '#F0EDE8' }}>
                Ayesha Eats Pune
              </div>
              <div className="font-body text-[10px] tracking-[2px] uppercase" style={{ color: '#6B6358' }}>
                Food Creator & Brand Storyteller
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {['Home', 'Content', 'Collabs', 'About', 'Services'].map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-body text-xs transition-colors duration-200"
                style={{ color: '#6B6358' }}
                onMouseEnter={e => (e.target.style.color = '#F0EDE8')}
                onMouseLeave={e => (e.target.style.color = '#6B6358')}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {[
              { icon: '📸', href: 'https://instagram.com' },
              { icon: '▶️', href: 'https://youtube.com' },
              { icon: '💬', href: 'https://wa.me/919876543210' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center text-sm transition-opacity hover:opacity-60"
                style={{
                  background: '#181818',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '2px',
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div
          className="mt-8 pt-6 text-center font-body text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)', color: '#6B6358' }}
        >
          © 2024 Ayesha Eats Pune — Made with ❤️ & a lot of biryani 🍛
        </div>
      </div>
    </footer>
  );
}
