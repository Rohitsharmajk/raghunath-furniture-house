import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';

const contactInfo = [
  {
    icon: <FaInstagram size={22} />,
    label: 'Instagram',
    value: 'raghunath_furniture_house',
    href: 'https://instagram.com/raghunath_furniture_house',
    action: 'Open Instagram',
    color: 'from-pink-500 to-purple-600',
  },
  {
    icon: <Mail size={22} />,
    label: 'Email',
    value: 'info@raghunathfurniture.com',
    href: 'mailto:info@raghunathfurniture.com',
    action: 'Send Email',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: <Phone size={22} />,
    label: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    action: 'Call Now',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: <MapPin size={22} />,
    label: 'Address',
    value: 'ByPass Road, Jourian, Akhnoor, Jammu & Kashmir',
    href: 'https://www.google.com/maps?q=32.834403829335535,74.57694822490161',
    action: 'Get Directions',
    color: 'from-red-500 to-orange-500',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-walnut/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-brand-gold font-medium">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mt-4 mb-6">
            Let's Create Your <span className="gradient-text">Dream Space</span>
          </h2>
          <p className="text-brand-cream/50 max-w-2xl mx-auto leading-relaxed">
            Visit our showroom or reach out to us through any channel. Our team is ready to help you find the perfect furniture for your home.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Cards */}
          <div className="space-y-4">
            {contactInfo.map((info, i) => (
              <AnimatedSection key={info.label} delay={i * 0.1} direction="right">
                <motion.a
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 8 }}
                  className="glass rounded-2xl p-5 flex items-center gap-4 group hover:border-brand-gold/20 transition-all duration-300 block"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center text-white shrink-0`}>
                    {info.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-brand-cream/40 uppercase tracking-wider mb-0.5">{info.label}</p>
                    <p className="text-sm text-brand-cream font-medium truncate">{info.value}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <span>{info.action}</span>
                    <ExternalLink size={12} />
                  </div>
                </motion.a>
              </AnimatedSection>
            ))}

            {/* Quick Action Buttons */}
            <AnimatedSection delay={0.4} direction="right">
              <div className="grid grid-cols-3 gap-3 mt-4">
                <motion.a
                  href="tel:+919876543210"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="py-3 px-4 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-white text-xs font-semibold text-center"
                >
                  Call Now
                </motion.a>
                <motion.a
                  href="mailto:info@raghunathfurniture.com"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xs font-semibold text-center"
                >
                  Send Email
                </motion.a>
                <motion.a
                  href="https://instagram.com/raghunath_furniture_house"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="py-3 px-4 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 text-white text-xs font-semibold text-center"
                >
                  Instagram
                </motion.a>
              </div>
            </AnimatedSection>
          </div>

          {/* Map Placeholder */}
          <AnimatedSection direction="left">
            <div className="glass rounded-2xl overflow-hidden h-full min-h-[400px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3372.5!2d74.57694822490161!3d32.834403829335535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDUwJzA0LjciTiA3NMKwMzQnMzcuMCJF!5e0!3m2!1sen!2sin!4v1704067200000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.8) contrast(1.1) brightness(0.7)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Raghunath Furniture House Location"
                className="absolute inset-0"
              />
              {/* Overlay Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} className="text-brand-gold" />
                  <span className="text-sm font-semibold text-brand-cream">Raghunath Furniture House</span>
                </div>
                <p className="text-xs text-brand-cream/50">
                  ByPass Road, Jourian, Akhnoor, Jammu & Kashmir
                </p>
                <p className="text-xs text-brand-gold mt-2">
                  Mon - Sat: 10:00 AM - 8:00 PM | Sunday: 11:00 AM - 6:00 PM
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
