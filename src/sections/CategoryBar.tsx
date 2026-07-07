import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sofa, Bed, UtensilsCrossed, Armchair, DoorClosed, Tv, Coffee, Briefcase } from 'lucide-react';
import { categories } from '../data/products';

const iconMap: Record<string, React.ReactNode> = {
  Sofa: <Sofa size={16} />,
  Bed: <Bed size={16} />,
  UtensilsCrossed: <UtensilsCrossed size={16} />,
  Armchair: <Armchair size={16} />,
  DoorClosed: <DoorClosed size={16} />,
  Tv: <Tv size={16} />,
  Coffee: <Coffee size={16} />,
  Briefcase: <Briefcase size={16} />,
};

export default function CategoryBar() {
  const [activeCategory, setActiveCategory] = useState('sofas');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const productsSection = document.getElementById('products');
      const contactSection = document.getElementById('contact');
      if (productsSection && contactSection) {
        const productsTop = productsSection.getBoundingClientRect().top;
        const contactTop = contactSection.getBoundingClientRect().top;
        setIsVisible(productsTop <= 150 && contactTop > 300);
      }

      // Update active category based on scroll
      for (let i = categories.length - 1; i >= 0; i--) {
        const el = document.getElementById(`category-${categories[i].id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveCategory(categories[i].id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (categoryId: string) => {
    const el = document.getElementById(`category-${categoryId}`);
    if (el) {
      const offset = 160;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -60, opacity: 0 }}
      className="fixed top-20 left-0 right-0 z-40 glass-dark border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-1 overflow-x-auto category-scroll py-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleClick(cat.id)}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 shrink-0 ${
                activeCategory === cat.id
                  ? 'text-brand-gold'
                  : 'text-brand-cream/50 hover:text-brand-cream/80'
              }`}
            >
              <span className="opacity-70">{iconMap[cat.icon]}</span>
              <span>{cat.label}</span>
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="categoryIndicator"
                  className="absolute inset-0 rounded-full bg-brand-gold/10 border border-brand-gold/20"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
