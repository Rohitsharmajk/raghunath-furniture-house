import AnimatedSection from '../components/AnimatedSection';
import AnimatedCounter from '../components/AnimatedCounter';
import { motion } from 'framer-motion';
import { Users, Calendar, Truck, Hammer, TreeDeciduous, Gem, Pencil, BadgeIndianRupee } from 'lucide-react';

const stats = [
  { value: 5000, suffix: '+', label: 'Happy Customers', Icon: Users },
  { value: 40, suffix: '+', label: 'Years Experience', Icon: Calendar },
  { value: 1000, suffix: '+', label: 'Furniture Delivered', Icon: Truck },
  { value: 50, suffix: '+', label: 'Expert Craftsmen', Icon: Hammer },
];

const values = [
  { Icon: TreeDeciduous, title: 'Quality Craftsmanship', desc: 'Every piece is meticulously handcrafted by skilled artisans with decades of experience.' },
  { Icon: Gem, title: 'Premium Materials', desc: 'We source only the finest Sheesham, Teak, and Rosewood for lasting beauty.' },
  { Icon: Pencil, title: 'Custom Furniture', desc: 'Design your dream furniture tailored to your space and style preferences.' },
  { Icon: BadgeIndianRupee, title: 'Affordable Pricing', desc: 'Direct-from-workshop pricing ensures premium quality at honest prices.' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-brand-gold font-medium">About Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mt-4 mb-6">
            Trusted <span className="gradient-text">Furniture House</span> Since 1980s
          </h2>
          <p className="text-brand-cream/50 max-w-2xl mx-auto leading-relaxed">
            For over four decades, Raghunath Furniture House has been transforming homes with exquisite handcrafted furniture that combines traditional artistry with modern design sensibilities.
          </p>
        </AnimatedSection>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <AnimatedSection direction="right">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/8135267/pexels-photo-8135267.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800"
                  alt="Raghunath Furniture Showroom"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-4 sm:right-6 glass rounded-2xl p-5 shadow-2xl shadow-black/30"
              >
                <div className="text-center">
                  <p className="text-3xl font-playfair font-bold text-brand-gold">40+</p>
                  <p className="text-xs text-brand-cream/60 mt-1">Years of Trust</p>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Values */}
          <AnimatedSection direction="left" className="space-y-6">
            <h3 className="text-2xl font-playfair font-bold mb-2">
              Why Families <span className="gradient-text">Trust</span> Us
            </h3>
            <p className="text-brand-cream/50 text-sm leading-relaxed mb-6">
              We believe furniture is more than just utility — it's an expression of your personality. That's why we pour heart and soul into every piece we create.
            </p>
            {values.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold/20 transition-colors">
                  <item.Icon size={22} className="text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-cream mb-1">{item.title}</h4>
                  <p className="text-sm text-brand-cream/40 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 text-center glow-hover group hover:border-brand-gold/20 transition-all duration-500">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-brand-gold/10 flex items-center justify-center">
                  <stat.Icon size={22} className="text-brand-gold" />
                </div>
                <p className="text-3xl sm:text-4xl font-playfair font-bold text-brand-gold">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs text-brand-cream/40 mt-2 tracking-wide">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
