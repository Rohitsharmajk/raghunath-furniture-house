import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { testimonials } from '../data/products';

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-brand-gold font-medium">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mt-4 mb-6">
            What Our <span className="gradient-text">Customers</span> Say
          </h2>
        </AnimatedSection>

        <div className="relative max-w-3xl mx-auto">
          {/* Navigation Arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-14 z-10 w-10 h-10 rounded-full glass flex items-center justify-center text-brand-cream hover:text-brand-gold hover:border-brand-gold/30 transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-14 z-10 w-10 h-10 rounded-full glass flex items-center justify-center text-brand-cream hover:text-brand-gold hover:border-brand-gold/30 transition-all"
          >
            <ChevronRight size={20} />
          </button>

          {/* Testimonial Card */}
          <div className="min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="glass rounded-3xl p-8 sm:p-10 text-center w-full"
              >
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-gold/30 to-brand-walnut/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-playfair font-bold text-brand-gold">{testimonials[current].initials}</span>
                </div>

                {/* Stars */}
                <div className="flex items-center justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < testimonials[current].rating
                          ? 'fill-brand-gold text-brand-gold'
                          : 'text-brand-charcoal'
                      }
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-brand-cream/70 text-sm sm:text-base leading-relaxed mb-6 italic">
                  "{testimonials[current].text}"
                </p>

                {/* Name */}
                <h4 className="font-playfair font-bold text-brand-cream">
                  {testimonials[current].name}
                </h4>
                <p className="text-xs text-brand-cream/40 mt-1">
                  {testimonials[current].location}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-brand-gold w-6'
                    : 'bg-brand-cream/20 hover:bg-brand-cream/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
