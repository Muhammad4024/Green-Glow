import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/*
  Real distinct before/after photo pairs — genuine visual difference,
  not just a colour filter. Pairs are matched by garden type/setting.
*/
const pairs = [
  {
    label: 'Garden Clearance',
    // Before: neglected backyard — overgrown vines, tools left out, tangled vegetation
    before: 'https://images.unsplash.com/photo-1773919679994-0ce5cce45329?w=1200&q=90&auto=format&fit=crop',
    thumbBefore: 'https://images.unsplash.com/photo-1773919679994-0ce5cce45329?w=300&q=75&auto=format&fit=crop',
    // After: beautiful Cambridge UK residential garden — lush, green, fully maintained
    after: 'https://images.unsplash.com/photo-1720992471461-ca9c0f3a3478?w=1200&q=90&auto=format&fit=crop',
    thumbAfter: 'https://images.unsplash.com/photo-1720992471461-ca9c0f3a3478?w=300&q=75&auto=format&fit=crop',
    beforeDesc: 'Overgrown & neglected — vegetation out of control',
    afterDesc:  'Cleared, planted & beautifully maintained',
  },
  {
    label: 'Lawn & Garden',
    // Before: gate almost hidden behind heavily overgrown plants — unmanaged garden boundary
    before: 'https://images.unsplash.com/photo-1769690177043-c28ce822a4f7?w=1200&q=90&auto=format&fit=crop',
    thumbBefore: 'https://images.unsplash.com/photo-1769690177043-c28ce822a4f7?w=300&q=75&auto=format&fit=crop',
    // After: Arley Hall, Cheshire — stunning formal English garden with manicured emerald lawn
    after: 'https://images.unsplash.com/photo-1641317430847-243b44c07125?w=1200&q=90&auto=format&fit=crop',
    thumbAfter: 'https://images.unsplash.com/photo-1641317430847-243b44c07125?w=300&q=75&auto=format&fit=crop',
    beforeDesc: 'Boundary lost to overgrown plants & weeds',
    afterDesc:  'Manicured lawn, trimmed hedges & open space',
  },
  {
    label: 'Garden Path',
    // Before: overgrown garden path — stone steps buried under leaves & wild growth
    before: 'https://images.unsplash.com/photo-1759624439390-252dbdd2539e?w=1200&q=90&auto=format&fit=crop',
    thumbBefore: 'https://images.unsplash.com/photo-1759624439390-252dbdd2539e?w=300&q=75&auto=format&fit=crop',
    // After: National Trust UK garden — lush symmetrical path, immaculate greenery
    after: 'https://images.unsplash.com/photo-1692339267725-ce644ac805ec?w=1200&q=90&auto=format&fit=crop',
    thumbAfter: 'https://images.unsplash.com/photo-1692339267725-ce644ac805ec?w=300&q=75&auto=format&fit=crop',
    beforeDesc: 'Path hidden by weeds, leaves & wild growth',
    afterDesc:  'Clear pathway, lush hedges, perfectly kept',
  },
];

function Slider({ pair }) {
  const [position, setPosition] = useState(42);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const updatePosition = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition(Math.max(4, Math.min(((clientX - rect.left) / rect.width) * 100, 96)));
  }, []);

  const onMouseMove = useCallback((e) => { if (dragging.current) updatePosition(e.clientX); }, [updatePosition]);
  const onMouseUp   = useCallback(() => { dragging.current = false; }, []);
  const onTouchMove = useCallback((e) => { if (dragging.current) updatePosition(e.touches[0].clientX); }, [updatePosition]);

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup',   onMouseUp);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend',  onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup',   onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend',  onMouseUp);
    };
  }, [onMouseMove, onMouseUp, onTouchMove]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl select-none"
      style={{ cursor: 'col-resize' }}
      onMouseDown={(e) => { dragging.current = true; updatePosition(e.clientX); }}
      onTouchStart={(e) => { dragging.current = true; updatePosition(e.touches[0].clientX); }}
    >
      {/* ── BEFORE ── real overgrown/neglected garden photo */}
      <img
        src={pair.before}
        alt="Before"
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* ── AFTER ── real beautiful garden photo, revealed by drag */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      >
        <img
          src={pair.after}
          alt="After"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      </div>

      {/* BEFORE label */}
      <div className="absolute bottom-4 left-4 z-10 pointer-events-none" style={{ maxWidth: `${Math.min(position - 2, 44)}%` }}>
        <div className="bg-black/65 backdrop-blur-sm rounded-xl px-3 py-2">
          <p className="text-[11px] font-bold tracking-widest uppercase text-red-300 mb-0.5">✗ Before</p>
          <p className="text-white/75 text-[10px] leading-snug hidden sm:block">{pair.beforeDesc}</p>
        </div>
      </div>

      {/* AFTER label */}
      <div className="absolute bottom-4 right-4 z-10 pointer-events-none text-right" style={{ maxWidth: `${Math.min(100 - position - 2, 44)}%` }}>
        <div className="bg-black/65 backdrop-blur-sm rounded-xl px-3 py-2">
          <p className="text-[11px] font-bold tracking-widest uppercase text-gold mb-0.5">✓ After</p>
          <p className="text-white/75 text-[10px] leading-snug hidden sm:block">{pair.afterDesc}</p>
        </div>
      </div>

      {/* Glowing divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 glow-divider z-20 pointer-events-none"
        style={{ left: `${position}%`, backgroundColor: '#C9A84C' }}
      />

      {/* Drag handle */}
      <div
        className="absolute top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="relative flex items-center justify-center">
          <div className="absolute w-14 h-14 rounded-full bg-gold/20 animate-ping" />
          <div className="w-11 h-11 rounded-full bg-gold flex items-center justify-center shadow-xl shadow-gold/50 border-2 border-white/25">
            <ChevronLeft  size={12} className="text-forest-dark -mr-0.5" />
            <ChevronRight size={12} className="text-forest-dark -ml-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-16 sm:py-28 bg-forest overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold/60" />
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">Our Work</span>
            <div className="h-px w-10 bg-gold/60" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            See the Difference
          </h2>
          <p className="text-white/60 text-lg max-w-lg mx-auto">
            Drag the slider to reveal the transformation. Real gardens, real results.
          </p>
        </div>

        {/* Slider */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          <Slider key={active} pair={pairs[active]} />
        </motion.div>

        {/* Thumbnail row */}
        <div className="flex justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 flex-wrap">
          {pairs.map((pair, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative rounded-xl overflow-hidden transition-all duration-300 flex-shrink-0 ${
                active === i
                  ? 'ring-2 ring-gold ring-offset-2 ring-offset-forest scale-105 shadow-lg shadow-gold/30'
                  : 'opacity-50 hover:opacity-80'
              }`}
            >
              <div className="flex w-36 h-20 md:w-48 md:h-24">
                <div className="w-1/2 h-full overflow-hidden">
                  <img src={pair.thumbBefore} alt="Before" className="w-full h-full object-cover" draggable={false} />
                </div>
                <div className="w-1/2 h-full overflow-hidden">
                  <img src={pair.thumbAfter} alt="After" className="w-full h-full object-cover" draggable={false} />
                </div>
              </div>
              <div className="absolute inset-y-0 left-1/2 w-px bg-gold/80" />
              <div className="absolute inset-x-0 bottom-0 text-center text-white text-[9px] font-bold tracking-wider uppercase py-1.5 bg-black/65 backdrop-blur-sm">
                {pair.label}
              </div>
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-10 mt-6">
          <div className="flex items-center gap-2 text-white/45 text-xs">
            <span className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0" />
            Before — overgrown &amp; neglected
          </div>
          <div className="flex items-center gap-2 text-white/45 text-xs">
            <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
            After — transformed &amp; beautiful
          </div>
        </div>

      </div>
    </section>
  );
}
