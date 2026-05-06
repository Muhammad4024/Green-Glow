import { Phone, Mail, MapPin } from 'lucide-react';

function FacebookIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const serviceLinks = [
  'Garden Design & Makeovers',
  'Lawn Care & Maintenance',
  'Hedge Trimming & Pruning',
  'Patio & Decking Installation',
  'Fencing Installation',
  'Artificial Grass Laying',
  'Driveway Installation',
  'Garden Clearance',
];

const serviceAreas = [
  'Manchester',
  'Salford',
  'Stockport',
  'Trafford',
  'Bury',
  'Bolton',
  'Didsbury',
  'Chorlton',
  'Altrincham',
  'Stretford',
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-dark text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-display text-2xl font-bold text-gold mb-3">
              Manchester Green Glow
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Transforming outdoor spaces across Greater Manchester with craftsmanship, reliability, and genuine care.
            </p>

            {/* Gold leaf divider */}
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px flex-1 bg-gold/30" />
              <span className="text-gold text-lg">🍃</span>
              <div className="h-px flex-1 bg-gold/30" />
            </div>

            <div className="space-y-3">
              <a
                href="tel:01613001234"
                className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors text-sm"
              >
                <Phone size={15} className="text-gold" />
                0161 300 1234
              </a>
              <a
                href="mailto:hello@manchestergreenglow.co.uk"
                className="flex items-start gap-3 text-white/70 hover:text-gold transition-colors text-sm"
              >
                <Mail size={15} className="text-gold flex-shrink-0 mt-0.5" />
                <span className="break-all">hello@manchestergreenglow.co.uk</span>
              </a>
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <MapPin size={15} className="text-gold" />
                Manchester, Greater Manchester
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-gold/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-gold/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="text-white/60 hover:text-gold text-sm transition-colors text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">
              Service Areas
            </h4>
            <ul className="grid grid-cols-2 gap-2.5">
              {serviceAreas.map((area) => (
                <li key={area} className="text-white/60 text-sm flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-gold inline-block" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links + trust */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5 mb-8">
              {['Home', 'Services', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link.toLowerCase())}
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-gold font-semibold text-sm mb-1">Fully Insured</p>
              <p className="text-white/50 text-xs leading-relaxed">
                Public liability insurance up to £5 million for your complete peace of mind.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-xs text-center sm:text-left">
          <p>© 2025 Manchester Green Glow. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
