import { motion } from 'framer-motion';
import { Sparkles, BadgeIndianRupee, Palette, Truck, Handshake, Hammer, Shield, Heart } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { features } from '../data/products';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles size={28} />,
  BadgeIndianRupee: <BadgeIndianRupee size={28} />,
  Palette: <Palette size={28} />,
  Truck: <Truck size={28} />,
  Handshake: <Handshake size={28} />,
  Hammer: <Hammer size={28} />,
  Shield: <Shield size={28} />,
  Heart: <Heart size={28} />,
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-brand-gold font-medium">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mt-4 mb-6">
            The <span className="gradient-text">Raghunath</span> Difference
          </h2>
          <p className="text-brand-cream/50 max-w-2xl mx-auto leading-relaxed">
            What sets us apart from the rest? Our unwavering commitment to quality, craftsmanship, and customer satisfaction.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-2xl p-6 text-center glow-hover group hover:border-brand-gold/20 transition-all duration-500"
            >
              <motion.div
                whileHover={{ scale: 1.15, rotate: 5 }}
                className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-brand-gold/20 to-brand-walnut/20 flex items-center justify-center text-brand-gold"
              >
                {iconMap[feature.icon]}
              </motion.div>
              <h3 className="font-playfair font-bold text-brand-cream mb-2 group-hover:text-brand-gold transition-colors">
                {feature.title}
              </h3>
              <p className="text-xs text-brand-cream/40 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
