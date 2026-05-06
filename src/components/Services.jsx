import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Flower2,
  Scissors,
  TreePine,
  Layers,
  Fence,
  Leaf,
  Car,
  Trash2,
} from 'lucide-react';

const services = [
  {
    icon: Flower2,
    title: 'Garden Design & Makeovers',
    desc: 'Complete garden transformations tailored to your vision, lifestyle, and budget.',
  },
  {
    icon: Leaf,
    title: 'Lawn Care & Maintenance',
    desc: 'Regular mowing, scarifying, aeration, and feeding to keep your lawn lush year-round.',
  },
  {
    icon: Scissors,
    title: 'Hedge Trimming & Pruning',
    desc: 'Precision trimming and seasonal pruning for hedges, shrubs, and ornamental trees.',
  },
  {
    icon: Layers,
    title: 'Patio & Decking Installation',
    desc: 'Beautiful porcelain, natural stone, or timber decking installed to the highest standard.',
  },
  {
    icon: Fence,
    title: 'Fencing Installation',
    desc: 'Timber, composite, and metal fencing options fitted professionally and securely.',
  },
  {
    icon: TreePine,
    title: 'Artificial Grass Laying',
    desc: 'Premium artificial turf installed for a perfect, low-maintenance lawn all year round.',
  },
  {
    icon: Car,
    title: 'Driveway Installation',
    desc: 'Block paving, resin-bound gravel, or tarmac driveways that elevate your kerb appeal.',
  },
  {
    icon: Trash2,
    title: 'Garden Clearance',
    desc: 'Fast and efficient removal of waste, overgrowth, and unwanted garden debris.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="py-16 sm:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">What We Do</span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-forest mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto">
            From initial design concepts to ongoing maintenance — we handle every aspect of your outdoor space.
          </p>
        </div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {services.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="service-card bg-white rounded-2xl p-5 sm:p-6 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-forest/8 flex items-center justify-center mb-5" style={{ backgroundColor: 'rgba(27,67,50,0.08)' }}>
                <Icon size={22} className="text-forest" />
              </div>
              <h3 className="font-display font-semibold text-forest text-base mb-2 leading-snug">
                {title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-10 sm:mt-14">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-forest hover:bg-forest-light text-white font-semibold px-8 sm:px-10 py-4 rounded-full text-base transition-all duration-300 hover:shadow-xl hover:shadow-forest/30 hover:scale-105 w-full sm:w-auto"
          >
            Get a Free Quote for Any Service
          </button>
        </div>
      </div>
    </section>
  );
}
