import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/6758237/pexels-photo-6758237.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000"
          alt="Premium Furniture Showroom"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent" />
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/3 left-1/6 w-64 h-64 bg-brand-walnut/10 rounded-full blur-2xl" style={{ animationDelay: '2s' }} />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
            <span className="text-xs tracking-widest uppercase text-brand-beige/80 font-medium">
              Premium Handcrafted Furniture
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-playfair font-bold leading-[1.1] mb-6"
          >
            Crafting Beautiful{' '}
            <span className="gradient-text">Furniture</span> for Beautiful{' '}
            <span className="gradient-text">Homes</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-lg sm:text-xl text-brand-cream/60 max-w-xl mb-10 leading-relaxed font-light"
          >
            Premium handcrafted furniture with timeless elegance. Transform your living spaces with pieces that tell a story of quality and sophistication.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(201,169,110,0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleScroll('#products')}
              className="px-8 py-4 bg-gradient-to-r from-brand-walnut to-brand-gold text-white font-semibold rounded-full text-sm tracking-wide hover:shadow-2xl transition-all duration-300"
            >
              Explore Collection
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleScroll('#contact')}
              className="px-8 py-4 glass text-brand-cream font-semibold rounded-full text-sm tracking-wide hover:bg-white/10 transition-all duration-300"
            >
              Contact Us
            </motion.button>
          </motion.div>

          {/* Stats Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex gap-8 sm:gap-12 mt-16"
          >
            {[
              { value: '5000+', label: 'Happy Customers' },
              { value: '40+', label: 'Years Experience' },
              { value: '1000+', label: 'Furniture Delivered' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl sm:text-3xl font-playfair font-bold text-brand-gold">
                  {stat.value}
                </p>
                <p className="text-xs text-brand-cream/40 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => handleScroll('#about')}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-brand-cream/30">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={20} className="text-brand-gold/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
