import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Leaf } from 'lucide-react';

function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const numericTarget = parseInt(target);

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * numericTarget));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

const stats = [
  { value: '100', suffix: '+', label: 'Projects Completed' },
  { value: '5', suffix: '★', label: 'Star Reviews' },
  { value: '10', suffix: '+', label: 'Years Experience' },
  { value: '100', suffix: '%', label: 'Satisfaction Guarantee' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-16 sm:py-28 bg-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center"
        >
          {/* Text column */}
          <div>
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-gold" />
              <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">About Us</span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-forest leading-tight mb-6"
            >
              Rooted in Manchester,{' '}
              <em className="not-italic text-gold">growing</em>{' '}
              across Greater Manchester
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6"
            >
              Manchester Green Glow is a local landscaping company dedicated to
              transforming outdoor spaces across Greater Manchester. Built on
              quality workmanship, reliability, and attention to detail, we
              treat every garden as if it were our own.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10"
            >
              From small domestic gardens to large commercial projects, our
              experienced team delivers results that our customers love —
              on time, every time, and within budget.
            </motion.p>

            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                <Leaf size={20} className="text-gold" />
              </div>
              <div>
                <p className="font-semibold text-forest text-sm">Certified & Fully Insured</p>
                <p className="text-gray-500 text-sm">Public liability insurance up to £5 million</p>
              </div>
            </motion.div>
          </div>

          {/* Stats column */}
          <div>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  className="bg-white rounded-2xl p-5 sm:p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                >
                  <div className="font-display text-4xl sm:text-5xl font-bold text-forest mb-2">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      duration={1800 + i * 200}
                    />
                  </div>
                  <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                  <div className="mt-4 h-1 w-8 bg-gold rounded-full" />
                </motion.div>
              ))}
            </div>

            {/* Area coverage badge */}
            <motion.div
              variants={itemVariants}
              className="mt-6 bg-forest rounded-2xl p-4 sm:p-6 text-white flex items-start sm:items-center gap-3 sm:gap-4"
            >
              <div className="text-3xl">📍</div>
              <div>
                <p className="font-semibold text-gold text-sm uppercase tracking-wider mb-1">Service Area</p>
                <p className="text-white/80 text-sm leading-relaxed">
                  Manchester · Salford · Stockport · Trafford · Bury · Bolton & surrounding areas
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
