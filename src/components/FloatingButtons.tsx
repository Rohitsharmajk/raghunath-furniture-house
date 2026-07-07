import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, MessageCircle, Phone, X } from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Back to Top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-6 z-50 w-12 h-12 rounded-full bg-brand-charcoal border border-white/10 flex items-center justify-center text-brand-gold shadow-lg shadow-black/30 hover:bg-brand-walnut transition-colors"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Contact Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {showContact && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              className="absolute bottom-16 right-0 glass-dark rounded-2xl p-4 w-56 shadow-2xl shadow-black/40 mb-2"
            >
              <p className="text-xs text-brand-cream/60 mb-3 font-medium">Quick Contact</p>
              <div className="space-y-2">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <Phone size={14} className="text-green-400" />
                  </div>
                  <span className="text-xs text-brand-cream/70 group-hover:text-brand-cream transition-colors">Call Us</span>
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <FaWhatsapp size={14} className="text-green-400" />
                  </div>
                  <span className="text-xs text-brand-cream/70 group-hover:text-brand-cream transition-colors">WhatsApp</span>
                </a>
                <a
                  href="https://instagram.com/raghunath_furniture_house"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
                    <FaInstagram size={14} className="text-pink-400" />
                  </div>
                  <span className="text-xs text-brand-cream/70 group-hover:text-brand-cream transition-colors">Instagram</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowContact(!showContact)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
            showContact
              ? 'bg-brand-charcoal border border-white/10 text-brand-cream'
              : 'bg-gradient-to-r from-brand-walnut to-brand-gold text-white shadow-brand-gold/20'
          }`}
        >
          {showContact ? <X size={22} /> : <MessageCircle size={22} />}
        </motion.button>
      </div>
    </>
  );
}
