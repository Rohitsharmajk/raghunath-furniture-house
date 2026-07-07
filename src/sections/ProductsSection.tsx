import AnimatedSection from '../components/AnimatedSection';
import ProductCard from '../components/ProductCard';
import { categories, products, productFeatures } from '../data/products';
import { motion } from 'framer-motion';
import { Shield, Check, Sofa, Bed, UtensilsCrossed, Armchair, DoorClosed, Tv, Coffee, Briefcase } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Sofa: <Sofa size={28} className="text-brand-gold" />,
  Bed: <Bed size={28} className="text-brand-gold" />,
  UtensilsCrossed: <UtensilsCrossed size={28} className="text-brand-gold" />,
  Armchair: <Armchair size={28} className="text-brand-gold" />,
  DoorClosed: <DoorClosed size={28} className="text-brand-gold" />,
  Tv: <Tv size={28} className="text-brand-gold" />,
  Coffee: <Coffee size={28} className="text-brand-gold" />,
  Briefcase: <Briefcase size={28} className="text-brand-gold" />,
};

export default function ProductsSection() {
  return (
    <section id="products" className="py-24 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
      <div className="absolute top-1/3 left-0 w-64 h-64 bg-brand-walnut/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-brand-gold font-medium">Our Collection</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mt-4 mb-6">
            Explore Premium <span className="gradient-text">Furniture</span>
          </h2>
          <p className="text-brand-cream/50 max-w-2xl mx-auto leading-relaxed">
            Discover our handpicked collection of furniture crafted with precision and passion. Each piece is designed to elevate your living spaces.
          </p>
        </AnimatedSection>

        {/* Product Features Bar */}
        <AnimatedSection className="mb-16">
          <div className="glass rounded-2xl p-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-2 text-brand-gold">
              <Shield size={18} />
              <span className="text-sm font-semibold">Quality Promise</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-white/10" />
            {productFeatures.map((feature) => (
              <span key={feature} className="text-xs text-brand-cream/60 whitespace-nowrap flex items-center gap-1.5">
                <Check size={12} className="text-brand-gold" />
                {feature}
              </span>
            ))}
          </div>
        </AnimatedSection>

        {/* Category Sections */}
        {categories.map((category) => {
          const catProducts = products.filter((p) => p.category === category.id);
          if (catProducts.length === 0) return null;

          return (
            <div key={category.id} id={`category-${category.id}`} className="mb-20">
              <AnimatedSection>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center">
                    {iconMap[category.icon]}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-playfair font-bold text-brand-cream">
                    {category.label}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-brand-gold/20 to-transparent ml-4" />
                </div>
              </AnimatedSection>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {catProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            </div>
          );
        })}

        {/* CTA */}
        <AnimatedSection className="text-center mt-8">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(201,169,110,0.2)' }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-brand-walnut to-brand-gold text-white font-semibold rounded-full text-sm tracking-wide"
          >
            View All Products
          </motion.button>
        </AnimatedSection>
      </div>
    </section>
  );
}
