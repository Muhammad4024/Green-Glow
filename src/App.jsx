import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Chatbot from './components/Chatbot';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <BeforeAfter />
        <WhyChooseUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Chatbot />

      {/* Mobile floating CTA */}
      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="fixed bottom-24 left-6 z-40 md:hidden bg-gold hover:bg-gold-light text-forest-dark font-bold text-sm px-5 py-3 rounded-full shadow-xl shadow-gold/40 transition-all duration-300 hover:scale-105"
      >
        Get a Quote
      </a>
    </>
  );
}
