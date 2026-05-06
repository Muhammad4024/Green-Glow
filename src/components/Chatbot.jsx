import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Leaf } from 'lucide-react';

// ─── Rule-based response engine ──────────────────────────────────────────────

const RESPONSES = [
  {
    keywords: ['hello', 'hi', 'hey', 'hiya', 'good morning', 'good afternoon'],
    reply: () => "Hi there! 👋 Welcome to Manchester Green Glow. I'm here to help with any questions about our landscaping services. What can I help you with today?",
  },
  {
    keywords: ['price', 'cost', 'how much', 'quote', 'charge', 'fee', 'pricing', 'rates', 'expensive'],
    reply: () => "Great question! Here are rough starting prices:\n\n🌿 Garden clearance — from £150\n🌿 Lawn care (per visit) — from £40\n🌿 Hedge trimming — from £60\n🌿 Patio installation — from £800\n🌿 Artificial grass — from £600\n🌿 Driveway — from £1,500\n\nFor an accurate quote tailored to your garden, just fill in our contact form — it's completely free! 😊",
  },
  {
    keywords: ['service', 'services', 'offer', 'do you do', 'can you do', 'what do'],
    reply: () => "We offer a full range of landscaping services across Greater Manchester:\n\n✅ Garden Design & Makeovers\n✅ Lawn Care & Maintenance\n✅ Hedge Trimming & Pruning\n✅ Patio & Decking Installation\n✅ Fencing Installation\n✅ Artificial Grass Laying\n✅ Driveway Installation\n✅ Garden Clearance\n\nWhich service are you interested in? I can give you more details!",
  },
  {
    keywords: ['lawn', 'grass', 'turf', 'mow', 'mowing'],
    reply: () => "We offer full lawn care including mowing, scarifying, aeration, feeding, and overseeding. We also install brand-new turf and premium artificial grass. Lawn maintenance visits start from just £40. Would you like a free quote? 🌱",
  },
  {
    keywords: ['artificial', 'fake grass', 'astro', 'astroturf', 'fake lawn'],
    reply: () => "Our artificial grass installations are super popular! We use premium quality turf that looks incredibly realistic and lasts 15+ years. Prices start from around £600 depending on the area size. No more mowing, no watering — perfect for busy families! Want a free quote?",
  },
  {
    keywords: ['patio', 'decking', 'deck', 'porcelain', 'slabs', 'flagging'],
    reply: () => "We install beautiful patios using porcelain, natural stone, or block paving. Decking in timber or composite is also available. Patio installations start from around £800+VAT depending on size and materials. We can design something to perfectly match your home. Shall I arrange a free visit? 🏡",
  },
  {
    keywords: ['driveway', 'block paving', 'resin', 'tarmac', 'tarmacadam'],
    reply: () => "We install stunning driveways in block paving, resin-bound gravel, or tarmac. Prices typically start from £1,500 depending on size. A new driveway can really transform your home's kerb appeal! Get in touch for a free no-obligation quote.",
  },
  {
    keywords: ['fence', 'fencing', 'panel', 'gate', 'boundary'],
    reply: () => "We supply and install timber, composite, and metal fencing to suit any garden style and budget. Panel fencing starts from around £40 per panel fitted. We also fit gates. Would you like a free quote for your fencing project?",
  },
  {
    keywords: ['hedge', 'hedges', 'trim', 'trimming', 'prune', 'pruning', 'bush', 'shrub'],
    reply: () => "We offer professional hedge trimming and shrub pruning to keep your garden neat and tidy all year round. Single visit from £60, or we can set up a regular maintenance schedule. We handle all heights and species. Fancy a free estimate?",
  },
  {
    keywords: ['clearance', 'clear', 'rubbish', 'waste', 'tidy', 'overgrown', 'junk', 'debris'],
    reply: () => "Our garden clearance service gets rid of overgrowth, old plants, rubbish, and garden waste quickly and efficiently. We take everything away so you don't have to. Prices start from £150 depending on the size of the job. Want us to take a look?",
  },
  {
    keywords: ['design', 'redesign', 'makeover', 'landscape', 'landscaping', 'new garden', 'transform'],
    reply: () => "Our full garden design and makeover service is where we really shine! We'll work with your vision, budget, and lifestyle to create the outdoor space you've always wanted. Everything is handled from design right through to completion. Book a free consultation and let's talk ideas! 🌺",
  },
  {
    keywords: ['area', 'areas', 'cover', 'location', 'manchester', 'salford', 'stockport', 'bolton', 'bury', 'trafford', 'didsbury', 'chorlton', 'stretford', 'altrincham', 'wigan', 'oldham'],
    reply: () => "We cover the whole of Greater Manchester including:\n\n📍 Manchester City\n📍 Salford\n📍 Stockport\n📍 Trafford & Altrincham\n📍 Bury\n📍 Bolton\n📍 Didsbury & Chorlton\n📍 And surrounding areas!\n\nNot sure if we cover your postcode? Just ask and we'll confirm! 😊",
  },
  {
    keywords: ['insured', 'insurance', 'liability', 'certified', 'qualified', 'trusted', 'safe'],
    reply: () => "Absolutely — Manchester Green Glow is fully insured with public liability cover up to £5 million. You're in safe hands! All our team are experienced professionals who take pride in their work. 🛡️",
  },
  {
    keywords: ['book', 'booking', 'appointment', 'visit', 'when', 'available', 'schedule', 'slot'],
    reply: () => "Booking is easy! You can:\n\n📞 Call us on 0161 300 1234\n📝 Fill in our contact form on this page\n\nWe'll arrange a free no-obligation visit at a time that suits you. We're available Mon–Sat 7:30am–6pm. What works best for you?",
  },
  {
    keywords: ['free', 'estimate', 'obligation', 'no obligation'],
    reply: () => "Yes, all our quotes are completely free with no obligation whatsoever! We'll come out, take a proper look at your garden, and give you a detailed written quote. No pressure, no hidden charges. Just fill in our contact form to get started! ✅",
  },
  {
    keywords: ['how long', 'how many days', 'duration', 'time', 'quickly', 'fast'],
    reply: () => "It depends on the job! A garden clearance can be done in a day. Lawn maintenance is usually a few hours. Larger projects like patios or driveways typically take 2–5 days. We'll always give you a clear timeline upfront so you know exactly what to expect. 📅",
  },
  {
    keywords: ['contact', 'phone', 'call', 'email', 'reach', 'get in touch', 'number'],
    reply: () => "You can reach us here:\n\n📞 Phone: 0161 300 1234\n📧 Email: hello@manchestergreenglow.co.uk\n⏰ Hours: Mon–Sat 7:30am–6pm\n\nOr just scroll down to our contact form and we'll get back to you within 24 hours!",
  },
  {
    keywords: ['guarantee', 'satisfaction', 'promise', 'warranty', 'happy'],
    reply: () => "We offer a 100% satisfaction guarantee on all our work. If you're not completely happy, we'll come back and put it right — simple as that. Over 100 five-star reviews speak for themselves! ⭐⭐⭐⭐⭐",
  },
  {
    keywords: ['review', 'reviews', 'rating', 'star', 'trustpilot', 'google', 'feedback'],
    reply: () => "We're proud to have over 100 five-star reviews from happy customers across Greater Manchester! Our customers love our reliability, quality of work, and friendly team. Check out the reviews section on this page to read what they say. 😊",
  },
  {
    keywords: ['pay', 'payment', 'deposit', 'cash', 'card', 'invoice', 'bank transfer'],
    reply: () => "We accept cash, bank transfer, and card payments. For larger projects we typically ask for a small deposit to secure your booking, with the balance due on completion. We'll always be transparent about payment terms upfront.",
  },
  {
    keywords: ['thank', 'thanks', 'cheers', 'appreciate', 'helpful'],
    reply: () => "You're very welcome! 😊 If there's anything else I can help with, just ask. Or if you're ready to get started, fill in our contact form and we'll be in touch within 24 hours. Have a lovely day! 🌿",
  },
  {
    keywords: ['bye', 'goodbye', 'see you', 'later', 'cya'],
    reply: () => "Goodbye! Thanks for chatting with Manchester Green Glow. Don't forget — free quotes available anytime. Have a great day! 🌿",
  },
];

const FALLBACK_REPLIES = [
  "That's a great question! For the most accurate answer, give us a call on 0161 300 1234 or fill in our contact form and we'll get back to you within 24 hours. 😊",
  "I'm not sure I caught that! Could you ask about our services, pricing, areas we cover, or how to book a free quote? I'm happy to help with any of those!",
  "Good question — it's best to speak with one of our team directly for that. Call us on 0161 300 1234 Mon–Sat 7:30am–6pm, or drop us a message via the contact form. 🌿",
];

let fallbackIndex = 0;

function getReply(userInput) {
  const lower = userInput.toLowerCase();
  for (const rule of RESPONSES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.reply();
    }
  }
  const reply = FALLBACK_REPLIES[fallbackIndex % FALLBACK_REPLIES.length];
  fallbackIndex++;
  return reply;
}

// ─── UI Components ────────────────────────────────────────────────────────────

function Message({ role, content }) {
  const isUser = role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-forest flex items-center justify-center flex-shrink-0 mr-2 mt-1">
          <Leaf size={13} className="text-gold" />
        </div>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
          isUser
            ? 'bg-gold text-forest-dark font-medium rounded-br-sm'
            : 'bg-gray-100 text-gray-800 rounded-bl-sm'
        }`}
      >
        {content}
      </div>
    </div>
  );
}

const QUICK_QUESTIONS = [
  'What services do you offer?',
  'How much does it cost?',
  'What areas do you cover?',
  'Book a free quote',
];

const INITIAL_MESSAGE = {
  role: 'assistant',
  content: "Hi there! 👋 I'm the Manchester Green Glow assistant. Ask me anything about our services, pricing, or to book a free quote!",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = (text) => {
    const trimmed = (text || input).trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);
    setInput('');
    setLoading(true);

    // Simulate a short typing delay for realism
    setTimeout(() => {
      const reply = getReply(trimmed);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      setLoading(false);
    }, 600 + Math.random() * 400);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat bubble */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gold hover:bg-gold-light rounded-full shadow-xl shadow-gold/40 flex items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label="Open chat"
      >
        <span className="text-2xl">🌿</span>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse" />
      </button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-50 flex flex-col rounded-2xl shadow-2xl overflow-hidden border border-white/10"
            style={{ maxHeight: '70vh', height: '520px' }}
          >
            {/* Header */}
            <div className="bg-forest px-5 py-4 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center">
                  <Leaf size={17} className="text-gold" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Manchester Green Glow</p>
                  <p className="text-green-400 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                    Online — here to help
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white/60 hover:text-white transition-colors p-1"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 bg-white">
              {messages.map((msg, i) => (
                <Message key={i} role={msg.role} content={msg.content} />
              ))}
              {loading && (
                <div className="flex items-center gap-2 ml-9 mb-3">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-gray-300"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick question chips */}
            {messages.length <= 2 && (
              <div className="px-3 pt-2 pb-1 bg-white flex flex-wrap gap-2 border-t border-gray-100">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-xs bg-beige hover:bg-gold/20 text-forest border border-gray-200 hover:border-gold/40 px-3 py-1.5 rounded-full transition-all duration-200"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="border-t border-gray-100 p-3 bg-white flex-shrink-0">
              <div className="flex gap-2 items-end">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Ask anything about our services..."
                  rows={1}
                  className="flex-1 resize-none rounded-xl border border-gray-200 px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold placeholder-gray-400 max-h-24 overflow-y-auto"
                  style={{ lineHeight: '1.4' }}
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  className="w-10 h-10 rounded-xl bg-gold hover:bg-gold-light disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-200 flex-shrink-0"
                  aria-label="Send message"
                >
                  <Send size={16} className="text-forest-dark" />
                </button>
              </div>
              <p className="text-gray-300 text-[10px] text-center mt-2">
                Manchester Green Glow · 0161 300 1234
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
