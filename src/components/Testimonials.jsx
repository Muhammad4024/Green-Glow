import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah & James Thornton',
    area: 'Didsbury, Manchester',
    text: 'Absolutely transformed our back garden. The team were professional, tidy, and the quality of the new patio is stunning. We\'ve had so many compliments from the neighbours!',
    rating: 5,
  },
  {
    name: 'David Hartley',
    area: 'Salford',
    text: 'Used Manchester Green Glow for a full garden clearance and artificial grass installation. Brilliant job from start to finish. Will definitely use them again.',
    rating: 5,
  },
  {
    name: 'Emma Wilson',
    area: 'Stockport',
    text: 'The hedge trimming and garden maintenance service is second to none. Always on time, incredibly neat, and the garden has never looked better.',
    rating: 5,
  },
  {
    name: 'Mohammed Patel',
    area: 'Bolton',
    text: 'Had a full driveway installation done. Absolutely delighted with the result. The block paving looks fantastic and the team were a pleasure to have around.',
    rating: 5,
  },
  {
    name: 'Claire Hughes',
    area: 'Trafford',
    text: 'From the free quote to the final tidy-up, everything was handled perfectly. Our new garden design has given us an outdoor space we actually want to use!',
    rating: 5,
  },
  {
    name: 'Tom Blackwell',
    area: 'Bury',
    text: 'Prompt, professional, and great value. They laid new turf and installed a beautiful border. The lawn looks incredible. Highly recommend to anyone in Manchester.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    area: 'Chorlton, Manchester',
    text: 'I was hesitant about artificial grass but the team explained everything perfectly. The quality is amazing and I no longer have to worry about watering. Brilliant!',
    rating: 5,
  },
  {
    name: 'Kevin & Anne Morris',
    area: 'Altrincham',
    text: 'New fencing and decking installed with zero fuss. The lads were polite, worked efficiently and left everything spotless. Couldn\'t ask for more.',
    rating: 5,
  },
];

const doubledTestimonials = [...testimonials, ...testimonials];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} size={14} className="fill-gold text-gold" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-16 sm:py-28 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">Reviews</span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-forest mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-lg mx-auto">
            Over 100 five-star reviews from homeowners across Greater Manchester.
          </p>
        </div>

        {/* Infinite carousel */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-24 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, #FAFAFA, transparent)' }}
          />
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-24 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to left, #FAFAFA, transparent)' }}
          />

          <div className="overflow-hidden">
            <div className="testimonial-track">
              {doubledTestimonials.map((t, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-80 mx-3"
                >
                  <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 h-full shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <StarRating rating={t.rating} />
                      <Quote size={20} className="text-gold/30 flex-shrink-0" />
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                      "{t.text}"
                    </p>
                    <div className="border-t border-gray-100 pt-4">
                      <p className="font-semibold text-forest text-sm">{t.name}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{t.area}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Summary stats */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 mt-10 sm:mt-14 pt-10 sm:pt-14 border-t border-gray-200">
          {[
            { value: '4.9', label: 'Average Rating', suffix: '/5' },
            { value: '100+', label: 'Verified Reviews', suffix: '' },
            { value: '100%', label: 'Recommend Us', suffix: '' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl font-bold text-forest">
                {stat.value}<span className="text-2xl text-gold">{stat.suffix}</span>
              </div>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
