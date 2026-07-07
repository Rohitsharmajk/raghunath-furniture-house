import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import LoadingScreen from './components/LoadingScreen';
import FloatingButtons from './components/FloatingButtons';
import HeroSection from './sections/HeroSection';
import CategoryBar from './sections/CategoryBar';
import AboutSection from './sections/AboutSection';
import ProductsSection from './sections/ProductsSection';
import GallerySection from './sections/GallerySection';
import WhyChooseUs from './sections/WhyChooseUs';
import TestimonialsSection from './sections/TestimonialsSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>

      {!loading && (
        <div className="relative">
          <ScrollProgress />
          <Navbar />
          <CategoryBar />
          
          <main>
            <HeroSection />
            <AboutSection />
            <ProductsSection />
            <GallerySection />
            <WhyChooseUs />
            <TestimonialsSection />
            <ContactSection />
          </main>

          <Footer />
          <FloatingButtons />
        </div>
      )}
    </>
  );
}
