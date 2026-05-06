import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck, FileText, MapPin, ThumbsUp } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Licensed & Fully Insured',
    desc: 'We carry full public liability insurance up to £5 million, giving you complete peace of mind on every job.',
  },
  {
    icon: FileText,
    title: 'Free Estimates',
    desc: 'No obligation, no hidden costs. We visit your property and provide a detailed written quote at no charge.',
  },
  {
    icon: MapPin,
    title: 'Local Manchester Business',
    desc: 'Born and based in Greater Manchester. We know the area, the climate, and the community we serve.',
  },
  {
    icon: ThumbsUp,
    title: '100% Satisfaction Guarantee',
    desc: 'We\'re not happy until you are. If anything falls short of your expectations, we\'ll put it right — guaranteed.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-16 sm:py-28 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">Why Us</span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-forest mb-4">
            Why Choose Manchester Green Glow?
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto">
            We bring expertise, professionalism, and genuine passion to every single project.
          </p>
        </div>

        {/* Cards grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="bg-white rounded-2xl p-6 sm:p-8 text-center hover:shadow-xl hover:shadow-forest/10 transition-all duration-300 hover:-translate-y-2 border border-transparent hover:border-gold/20"
            >
              <div className="w-16 h-16 rounded-2xl bg-forest flex items-center justify-center mx-auto mb-6">
                <Icon size={28} className="text-gold" />
              </div>
              <h3 className="font-display font-bold text-forest text-lg mb-3">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-10 sm:mt-16 bg-forest rounded-3xl p-6 sm:p-10 text-center text-white"
        >
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
            Ready to transform your outdoor space?
          </h3>
          <p className="text-white/70 mb-6 sm:mb-8 max-w-lg mx-auto text-sm sm:text-base">
            Join over 100 happy Manchester homeowners who've trusted us with their gardens.
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gold hover:bg-gold-light text-forest-dark font-bold px-8 sm:px-10 py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-gold/30 hover:scale-105 w-full sm:w-auto"
          >
            Book Your Free Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}
