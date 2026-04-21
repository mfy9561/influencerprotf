import { brands } from '../data/dummyData';

export default function BrandScroll() {
  const doubled = [...brands, ...brands];
  return (
    <div className="py-5 overflow-hidden relative" style={{ background: '#111111' }}>
      <div className="divider-line mb-0" />
      <div
        className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #111111, transparent)' }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #111111, transparent)' }}
      />
      <p
        className="text-center font-body text-[10px] tracking-[4px] uppercase mb-5 pt-5"
        style={{ color: '#6B6358' }}
      >
        Brands I've Worked With
      </p>
      <div className="brand-scroll-track pb-5">
        {doubled.map((brand, i) => (
          <div key={i} className="flex items-center gap-2 mx-8 flex-shrink-0">
            <span className="text-base">{brand.emoji}</span>
            <span
              className="font-body text-sm font-medium whitespace-nowrap"
              style={{ color: '#6B6358' }}
            >
              {brand.name}
            </span>
            <span style={{ color: 'rgba(255,255,255,0.1)', marginLeft: '8px' }}>·</span>
          </div>
        ))}
      </div>
      <div className="divider-line mt-0" />
    </div>
  );
}
