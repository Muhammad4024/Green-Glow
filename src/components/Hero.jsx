import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grain-bg"
      style={{ backgroundColor: '#1B4332' }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(45,106,79,0.6) 0%, rgba(27,67,50,0.2) 60%, transparent 100%)',
          zIndex: 2,
        }}
      />

      {/* Gold corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-gold/30 pointer-events-none" style={{ zIndex: 3 }} />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-gold/30 pointer-events-none" style={{ zIndex: 3 }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-16 sm:py-32 text-center" style={{ zIndex: 4 }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-6 sm:mb-8"
        >
          <div className="h-px w-12 bg-gold/60" />
          <span className="text-gold/90 text-xs font-semibold tracking-[0.25em] uppercase">
            Manchester's Trusted Landscapers
          </span>
          <div className="h-px w-12 bg-gold/60" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.08] mb-6 sm:mb-8"
        >
          Transforming Gardens.{' '}
          <br className="hidden sm:block" />
          <span className="relative inline-block text-gold gold-underline-animate">
            Glowing Results.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="text-white/75 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-12"
        >
          Manchester's trusted landscaping specialists — bringing your outdoor
          space to life with craftsmanship you can trust.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full sm:w-auto"
        >
          <button
            onClick={() => scrollTo('contact')}
            className="group bg-gold hover:bg-gold-light text-forest-dark font-bold px-8 py-4 rounded-full text-base transition-all duration-300 hover:shadow-2xl hover:shadow-gold/40 hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            Get a Free Quote
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo('services')}
            className="border-2 border-white/40 hover:border-gold text-white hover:text-gold font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 hover:scale-105 w-full sm:w-auto"
          >
            Our Services
          </button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-12 sm:mt-20 text-white/50 text-xs tracking-widest uppercase"
        >
          {['Fully Insured', 'Free Estimates', '100+ Projects', '5★ Rated'].map((badge) => (
            <span key={badge} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-gold inline-block" />
              {badge}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-gold transition-colors flex flex-col items-center gap-1"
        style={{ zIndex: 4 }}
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
