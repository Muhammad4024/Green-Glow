import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';

const services = [
  'Garden Design & Makeovers',
  'Lawn Care & Maintenance',
  'Hedge Trimming & Pruning',
  'Patio & Decking Installation',
  'Fencing Installation',
  'Artificial Grass Laying',
  'Driveway Installation',
  'Garden Clearance',
  'Other',
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">Get in Touch</span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-forest mb-4">
            Request a Free Quote
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto">
            Fill in the form below and we'll get back to you within 24 hours. Prefer to talk? Give us a call.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-start"
        >
          {/* Form */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 md:p-10 shadow-sm border border-gray-100">
            {/* Call CTA */}
            <a
              href="tel:01613001234"
              className="flex items-center justify-center gap-3 w-full bg-forest hover:bg-forest-light text-white font-bold py-4 rounded-xl mb-8 transition-all duration-300 hover:shadow-lg group"
            >
              <Phone size={20} className="group-hover:animate-bounce" />
              <span>📞 Call Us: 0161 300 1234</span>
            </a>

            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-gray-400 text-sm">or fill in the form</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
                <h3 className="font-display text-2xl font-bold text-forest mb-2">
                  Thank you, {form.name || 'there'}!
                </h3>
                <p className="text-gray-500">
                  We've received your enquiry and will be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="07XXX XXXXXX"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Service Required *
                  </label>
                  <select
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors bg-white appearance-none"
                  >
                    <option value="" disabled>Select a service...</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, garden size, any specific requirements..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-light text-forest-dark font-bold py-4 rounded-xl text-base transition-all duration-300 hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.02]"
                >
                  Send Enquiry — It's Free!
                </button>

                <p className="text-gray-400 text-xs text-center">
                  By submitting this form you agree to be contacted regarding your enquiry.
                  We never share your details.
                </p>
              </form>
            )}
          </div>

          {/* Map + Info */}
          <div className="flex flex-col gap-6">
            {/* Map */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-72 lg:h-80">
              <iframe
                title="Manchester Map"
                src="https://maps.google.com/maps?q=53.5064506,-2.3200198&z=12&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact details */}
            <div className="bg-forest rounded-3xl p-5 sm:p-8 text-white">
              <h3 className="font-display text-xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-0.5">Phone</p>
                    <a href="tel:01613001234" className="text-white font-semibold hover:text-gold transition-colors">
                      0161 300 1234
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-0.5">Email</p>
                    <a href="mailto:hello@manchestergreenglow.co.uk" className="text-white font-semibold hover:text-gold transition-colors break-all text-sm sm:text-base">
                      hello@manchestergreenglow.co.uk
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-0.5">Based In</p>
                    <p className="text-white font-semibold">Manchester, Greater Manchester</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-0.5">Working Hours</p>
                    <p className="text-white font-semibold">Mon–Sat: 7:30am – 6:00pm</p>
                    <p className="text-white/60 text-sm">Sunday: Emergency calls only</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
