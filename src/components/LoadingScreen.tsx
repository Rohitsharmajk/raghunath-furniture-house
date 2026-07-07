import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[9999] bg-[#0f0f0f] flex items-center justify-center flex-col gap-6"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-gold to-brand-walnut flex items-center justify-center loading-glow"
      >
        <span className="text-3xl font-playfair font-bold text-white">R</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <h2 className="text-xl font-playfair font-bold gradient-text">
          Raghunath Furniture House
        </h2>
        <p className="text-brand-cream/40 text-xs mt-1 tracking-widest uppercase">
          Loading Premium Experience
        </p>
      </motion.div>
      <motion.div
        className="w-48 h-0.5 bg-brand-charcoal rounded-full overflow-hidden mt-2"
      >
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, ease: 'easeInOut' }}
          className="h-full bg-gradient-to-r from-brand-walnut to-brand-gold rounded-full"
        />
      </motion.div>
    </motion.div>
  );
}
