import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { FaInstagram, FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa';

const quickLinks = ['Home', 'About', 'Products', 'Gallery', 'Contact'];
const categoryLinks = ['Sofas', 'Beds', 'Dining Tables', 'Wardrobes', 'TV Units', 'Chairs', 'Coffee Tables', 'Office'];

export default function Footer() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative pt-20 pb-8">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-gold to-brand-walnut flex items-center justify-center text-white font-bold font-playfair text-lg">
                R
              </div>
              <div>
                <h3 className="text-lg font-playfair font-bold gradient-text">Raghunath</h3>
                <p className="text-[10px] tracking-[0.2em] uppercase text-brand-beige/60">Furniture House</p>
              </div>
            </div>
            <p className="text-sm text-brand-cream/40 leading-relaxed mb-4">
              Crafting premium handmade furniture since 2003. Transforming houses into beautiful homes with elegance and quality.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: <FaInstagram />, href: 'https://instagram.com/raghunath_furniture_house' },
                { icon: <FaFacebook />, href: '#' },
                { icon: <FaTwitter />, href: '#' },
                { icon: <FaYoutube />, href: '#' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-brand-cream/50 hover:text-brand-gold hover:border-brand-gold/30 transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair font-bold text-brand-cream mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => handleScroll(`#${link.toLowerCase()}`)}
                    className="text-sm text-brand-cream/40 hover:text-brand-gold hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-gold/30" />
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-playfair font-bold text-brand-cream mb-4">Categories</h4>
            <ul className="space-y-2">
              {categoryLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => handleScroll(`#category-${link.toLowerCase().replace(/\s+/g, '')}`)}
                    className="text-sm text-brand-cream/40 hover:text-brand-gold hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-gold/30" />
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair font-bold text-brand-cream mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="text-sm text-brand-cream/40">
                <span className="text-brand-gold text-xs block mb-0.5">Address</span>
                ByPass Road, Jourian, Akhnoor, Jammu & Kashmir
              </li>
              <li className="text-sm text-brand-cream/40">
                <span className="text-brand-gold text-xs block mb-0.5">Phone</span>
                +91 98765 43210
              </li>
              <li className="text-sm text-brand-cream/40">
                <span className="text-brand-gold text-xs block mb-0.5">Email</span>
                info@raghunathfurniture.com
              </li>
              <li className="text-sm text-brand-cream/40">
                <span className="text-brand-gold text-xs block mb-0.5">Instagram</span>
                @raghunath_furniture_house
              </li>
              <li className="text-sm text-brand-cream/40">
                <span className="text-brand-gold text-xs block mb-0.5">Hours</span>
                Mon - Sat: 10AM - 8PM
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-cream/30 flex items-center gap-1">
            © 2024 Raghunath Furniture House. Made with <Heart size={12} className="text-red-400" /> All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-brand-cream/30">
            <span className="hover:text-brand-cream/50 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-brand-cream/50 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-brand-cream/50 cursor-pointer transition-colors">Refund Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
