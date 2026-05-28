import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STUDIO_INFO } from '../data';
import Icon from './Icons';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Bridal Journey', href: '#journey' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Packages', href: '#packages' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? 'py-2.5 glass-nav shadow-[0_10px_30px_rgba(183,110,121,0.08)]' 
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <a href="#home" className="flex items-center gap-2.5 group cursor-pointer select-none">
            <div className="w-10 h-10 rounded-full bg-pink-pastel/70 flex items-center justify-center border border-white shadow-sm group-hover:scale-105 transition-transform duration-300 shrink-0">
              <Icon name="Sparkles" className="w-5 h-5 text-[#b76e79] animate-spin-slow" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold text-[#4e342e] tracking-wide group-hover:text-[#b76e79] transition-colors leading-tight block">
                Glamorous
              </span>
              <span className="font-cursive text-sm sm:text-base text-[#b76e79] font-medium leading-none block mt-0.5">
                Makeup Studio & Salon
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-white/30 px-3 py-1.5 rounded-full border border-white/50 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#7d5a5a] hover:text-[#b76e79] hover:bg-white/45 transition-all duration-300 uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex px-4 py-2 bg-gradient-to-r from-[#b76e79] to-[#c4828d] hover:from-[#c4828d] hover:to-[#b76e79] text-white font-semibold text-xs tracking-wider uppercase rounded-full shadow-md hover:scale-105 active:scale-95 duration-300 border border-white/20 select-none cursor-pointer"
            >
              Book Appointment
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile menu"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full glass-panel border-white/80 text-gray-700 hover:text-[#b76e79] focus:outline-none cursor-pointer transition-transform"
            >
              {mobileMenuOpen ? (
                <Icon name="X" className="w-5 h-5" />
              ) : (
                <Icon name="Menu" className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[64px] inset-x-0 z-35 bg-white/95 backdrop-blur-xl border-b border-pink-pastel p-6 shadow-xl lg:hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2 border-b border-gray-100 pb-1">
                ✧ studio sections ✧
              </p>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-4 rounded-xl text-sm font-semibold text-gray-800 hover:text-[#b76e79] hover:bg-pink-pastel/40 transition-all font-sans uppercase tracking-widest flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <Icon name="Sparkle" className="w-3.5 h-3.5 text-pink-baby opacity-60" />
                </a>
              ))}
              <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3">
                <a
                  href={`tel:${STUDIO_INFO.phone}`}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium border border-[#ffccd5] text-[#b76e79] hover:bg-pink-pastel/20 text-sm"
                >
                  <Icon name="Phone" className="w-4 h-4" />
                  <span>Call Madhavi Ma'am</span>
                </a>
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsapp}`}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium btn-rose-gold text-sm text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon name="MessageCircle" className="w-4 h-4 text-emerald-300 fill-emerald-300" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
