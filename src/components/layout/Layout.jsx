import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import AnimatedCursor from '../ui/AnimatedCursor';
import ScrollProgress from '../ui/ScrollProgress';
import { useMousePosition } from '../../hooks/useMousePosition';

/**
 * Layout — Root wrapper with navbar, footer, animated cursor,
 * scroll progress bar, mouse glow effect, and back-to-top button.
 */
export default function Layout({ children }) {
  const { x, y } = useMousePosition();
  const [showBackToTop, setShowBackToTop] = useState(false);

  /* Show back-to-top button after scrolling 300px */
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-dark">
      {/* Custom animated cursor */}
      <AnimatedCursor />

      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Mouse glow — soft violet radial gradient following cursor */}
      <div
        className="fixed pointer-events-none z-30"
        style={{
          left: x - 200,
          top: y - 200,
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main>{children}</main>

      {/* Footer */}
      <Footer />

      {/* Back-to-top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 p-3 rounded-full btn-shimmer text-white shadow-lg shadow-violet-500/20 hover:scale-110 transition-transform"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            aria-label="Back to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
