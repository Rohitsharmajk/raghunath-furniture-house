import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import type { Product } from '../data/products';

interface Props {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group glass rounded-2xl overflow-hidden glow-hover hover:border-brand-gold/20 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Price Badge */}
        <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-brand-gold/90 text-xs font-bold text-brand-dark">
          {product.price}
        </div>
        
        {/* Rating Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full glass text-xs">
          <Star size={12} className="fill-brand-gold text-brand-gold" />
          <span className="text-brand-cream font-medium">{product.rating}</span>
        </div>

        {/* Hover CTA */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.05 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2.5 bg-gradient-to-r from-brand-walnut to-brand-gold text-white text-xs font-semibold rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap"
        >
          View Details
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-playfair font-bold text-brand-cream text-lg mb-1 group-hover:text-brand-gold transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-brand-cream/40 mb-3 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-brand-cream/30">Material:</span>
            <span className="text-brand-cream/70">{product.material}</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-brand-cream/30">Finish:</span>
            <span className="text-brand-cream/70">{product.finish}</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-brand-cream/30">Size:</span>
            <span className="text-brand-cream/70">{product.dimensions}</span>
          </div>
        </div>

        {/* Colors */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[10px] text-brand-cream/30 uppercase tracking-wider">Colors:</span>
          <div className="flex flex-wrap gap-1">
            {product.colors.map((color) => (
              <span
                key={color}
                className="px-2 py-0.5 text-[10px] rounded-full bg-white/5 text-brand-cream/60 border border-white/5"
              >
                {color}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <span className="text-lg font-bold text-brand-gold font-playfair">{product.price}</span>
          <button className="text-xs text-brand-cream/50 hover:text-brand-gold transition-colors flex items-center gap-1">
            Details →
          </button>
        </div>
      </div>
    </motion.div>
  );
}
