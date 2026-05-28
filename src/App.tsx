/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  STUDIO_INFO,
  SERVICES,
  TIMELINE,
  PACKAGES,
  WHY_CHOOSE_US
} from './data';
import Header from './components/Header';
import Icon from './components/Icons';
import SparkleBackground from './components/SparkleBackground';
import ReviewSection from './components/ReviewSection';
import GallerySection from './components/GallerySection';
import ContactForm from './components/ContactForm';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen text-[#5d4037] overflow-x-hidden font-sans bg-[#fff5f7]">
      {/* Brand Intro Elegant Overlay */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="brand-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 z-50 bg-[#fff5f7] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Ambient glows behind intro */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#fff5f7] via-[#fce4ec] to-[#f3e5f5] opacity-90" />
            <div className="absolute top-[20%] left-[20%] w-[50vw] h-[50vw] bg-[#f8c8dc] opacity-35 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[20%] right-[20%] w-[50vw] h-[50vw] bg-[#e1bee7] opacity-35 blur-[120px] rounded-full pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center text-center px-6 max-w-md"
            >
              {/* Royal Rose Gold Glow Brand Orb */}
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="w-20 h-20 bg-gradient-to-tr from-[#b76e79] to-[#f8c8dc] rounded-full flex items-center justify-center text-white shadow-[0_12px_40px_rgba(183,110,121,0.35)] mb-6 border border-white/50"
              >
                <span className="font-serif italic font-medium text-3xl">G</span>
              </motion.div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-widest text-[#4e342e] mb-1.5 uppercase">
                GLAMOROUS
              </h2>
              
              <div className="h-[1px] w-20 bg-[#b76e79]/40 my-3.5 animate-pulse" />

              <p className="font-cursive text-3xl text-[#b76e79] font-medium tracking-wide">
                by Madhavi Ma'am
              </p>
              
              <p className="text-[10px] text-[#8d6e63] tracking-[0.3em] font-sans font-bold uppercase mt-6 opacity-75">
                ✧ THANE'S PREMIER BRIDAL LOUNGE ✧
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Sticky semi-transparent glass navbar */}
      <Header />

      {/* Floating sparkles background across hero and details background */}
      <div className="absolute inset-x-0 top-0 h-[120vh] z-0 pointer-events-none">
        <SparkleBackground />
      </div>

      <main className="relative z-10">
        
        {/* ==================== 1. HERO SECTION ==================== */}
        <section
          id="home"
          className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-center lg:grid lg:grid-cols-12 lg:gap-12 items-center"
        >
          {/* Left Side Info Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/60 border border-white/80 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-[#b76e79] shadow-sm"
            >
              <Icon name="Award" className="w-3.5 h-3.5" />
              <span>Thane's Premier Bridal Studio</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-serif font-medium leading-[1.1] text-[#4e342e] hover:scale-[1.005] transition-transform">
                Bridal looks that make <span className="text-gold-gradient italic font-semibold">you</span> the main character.
              </h1>
              
              <p className="text-lg sm:text-xl text-[#8d6e63] leading-relaxed pt-2">
                Shaadi, sangeet, reception – <span className="font-semibold text-[#b76e79]">we’ve got you covered.</span> Soft, flawless, and long-lasting transformations by Madhavi ma’am.
              </p>
            </motion.div>

            {/* Quick CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#contact"
                className="px-8 py-4 bg-[#b76e79] hover:scale-[1.02] text-white font-bold text-sm sm:text-base tracking-wider uppercase rounded-2xl shadow-xl shadow-rose-200/50 duration-300 border border-white/20 flex items-center gap-2 cursor-pointer"
              >
                <Icon name="Sparkles" className="w-5 h-5 animate-pulse" />
                <span>Book Bridal Makeup</span>
              </a>

              <a
                href={`https://wa.me/${STUDIO_INFO.whatsapp}?text=Hello%20Madhavi%20Ma'am!%20I'd%20like%20to%20inquire%20about%20your%20bridal%2520beauty%20makeover%20services.`}
                target="_blank"
                rel="noreferrer noopener"
                className="px-8 py-4 bg-white/60 backdrop-blur-md border border-white text-[#b76e79] font-bold text-sm sm:text-base tracking-wider uppercase rounded-2xl shadow-sm hover:scale-[1.02] duration-300 flex items-center gap-2 cursor-pointer"
              >
                <Icon name="MessageCircle" className="w-5 h-5 text-[#b76e79] fill-current" />
                <span>WhatsApp Now</span>
              </a>
            </motion.div>

            {/* Small Trust Badges under buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-white/40 max-w-xl text-[11px] font-bold text-[#b76e79] opacity-80 uppercase tracking-widest"
            >
              <div className="flex items-center gap-1">★ 5.0 Rating • 190+ Reviews</div>
              <div className="flex items-center gap-1 border-l border-white/60 pl-4">Women-Owned</div>
              <div className="flex items-center gap-1 border-l border-white/60 pl-4">LGBTQ+ Friendly</div>
            </motion.div>
          </div>

          {/* Right Side Glassmorphic Graphic Placeholder */}
          <div className="lg:col-span-5 w-full mt-12 lg:mt-0 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#b76e79]/5 rounded-[40px] pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative bg-white/45 backdrop-blur-md rounded-[40px] border border-white/60 flex flex-col justify-between p-8 text-center overflow-hidden h-full shadow-[0_12px_40px_rgba(183,110,121,0.05)] aspect-[4/5]"
            >
              <div className="self-end bg-[#b76e79] text-white text-[10px] tracking-widest font-bold uppercase px-4 py-1.5 rounded-full shadow-sm z-10 mx-auto">
                Studio Featured Makeover Look
              </div>

              {/* Aesthetic inner container */}
              <div className="my-auto py-8 w-full border-2 border-dashed border-[#b76e79]/30 rounded-[32px] flex flex-col items-center justify-center col-span-1 p-6 relative overflow-hidden space-y-4">
                <div className="w-16 h-16 bg-[#b76e79]/10 rounded-full flex items-center justify-center">
                  <Icon name="User" className="w-8 h-8 text-[#b76e79]" />
                </div>
                
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 text-[#b76e79]">
                  Madhavi Ma'am Specials
                </p>
                
                <h3 className="font-serif text-xl font-medium text-[#4e342e]">
                  Signature Bridal Glow
                </h3>

                <span className="text-xs text-[#b76e79] font-bold leading-relaxed border-2 border-dashed border-[#b76e79]/30 bg-[#fff5f7] px-5 py-3 rounded-2xl uppercase tracking-widest block select-none">
                  Upload Bridal Makeover Photo Here
                </span>

                <p className="text-[10px] text-[#8d6e63] font-light max-w-xs leading-relaxed">
                  Recommended size: 900x1200px portrait showing a modern dewy Indian bridal drape styling.
                </p>
              </div>

              <div className="flex items-center gap-2 justify-center py-2 bg-white/40 border border-white/80 rounded-xl">
                <Icon name="Sparkle" className="w-4 h-4 text-[#b76e79] animate-spin-slow" />
                <span className="text-[11px] font-bold text-[#b76e79] uppercase tracking-wider">
                  "★ 5.0 Rating • 190+ Reviews"
                </span>
              </div>
            </motion.div>
          </div>

          {/* Elegant VIEW SERVICES ↓ */}
          <div className="col-span-12 w-full flex justify-center pt-16 pb-4">
            <motion.a
              whileHover={{ scale: 1.03 }}
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              href="#services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#b76e79] hover:text-[#4e342e] transition-all duration-300 select-none cursor-pointer"
            >
              <span>VIEW SERVICES</span>
              <span className="text-sm font-bold">↓</span>
            </motion.a>
          </div>
        </section>

        {/* ==================== 2. ABOUT THE STUDIO & MADHAVI MA'AM ==================== */}
        <section id="about" className="py-24 bg-gradient-to-b from-[#fffbfa]/40 to-[#ffe5ec]/25 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column Text / Philosophy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-pastel/50 text-[#b76e79] font-medium text-xs tracking-wider uppercase font-sans">
                  <Icon name="Eye" className="w-4 h-4" />
                  <span>The Soul of Glamorous</span>
                </div>

                <h2 className="text-4xl sm:text-5xl font-serif text-[#4e342e] leading-tight">
                  Meet <span className="font-semibold text-rose-gold italic">Glamorous</span> Makeup Studio <br />
                  & <span className="text-shimmer italic font-semibold">Madhavi Ma'am</span>
                </h2>

                <div className="space-y-4 text-[#5d4037] font-light leading-relaxed text-base sm:text-lg">
                  <p>
                    Established inside the bustling heart of Thane, Glamorous is born out of a simple core philosophy: <strong className="font-medium text-[#b76e79]">understanding the uniqueness behind every face.</strong> We do not replicate copy-paste catalog styles. We listen to your expectations, respect your skin’s health, and create a customized aesthetic matching your heavy ornaments and lighting.
                  </p>
                  <p>
                    Our signature trademark is a <strong className="font-medium text-[#b76e79]">calm, organized and comforting environment.</strong> Brides often face immense stress on wedding mornings, and we make it our life priority to wrap you in sweet hospitality, soft calming music, polite behavior, and absolute patience.
                  </p>
                </div>

                {/* Sub-section on Madhavi Ma'am */}
                <div className="bg-white/55 border border-pink-pastel p-6 rounded-2xl space-y-3 shadow-inner mt-8">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-pink-pastel flex items-center justify-center">
                      <Icon name="Heart" className="w-4 h-4 text-[#b76e79] fill-[#b76e79]" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#b76e79]">
                      Madhavi Ma'am — Lead Makeup Maestro
                    </h3>
                  </div>
                  <p className="text-sm text-[#8d6e63] font-light leading-relaxed">
                    Widely referred to as "Madhavi Ma'am" by hundreds of happy brides in Thane, she brings heavy professional cosmetic experience and specialization in traditional South-Indian, Maharashtrian, Christian, and royal North-Indian bridal draperies. She is highly celebrated for her patient listening and clean, seamless lash mapping.
                  </p>
                </div>
              </div>

              {/* Right Column Photo Placeholder panel */}
              <div className="lg:col-span-5 relative w-full">
                <div className="absolute inset-0 bg-pink-pastel/30 rounded-3xl blur-2xl pointer-events-none" />
                <div className="relative glass-panel rounded-3xl p-6 border border-white/80 shadow-lg block aspect-[4/5] flex flex-col justify-between">
                  <span className="self-start text-[10px] tracking-widest font-mono text-gray-400 bg-white/80 px-3 py-1 rounded-full uppercase">
                    Artist & Workspace Portrait
                  </span>

                  <div className="my-auto py-12 flex flex-col items-center justify-center border-2 border-dashed border-[#b76e79]/30 rounded-2xl bg-white/40 p-6 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#ffccd5] flex items-center justify-center">
                      <Icon name="User" className="w-8 h-8 text-[#b76e79]" />
                    </div>
                    <p className="text-xs uppercase tracking-widest font-mono text-gray-400">
                      Studio Portrait Preview
                    </p>
                    <h4 className="font-serif text-xl text-[#4e342e] font-medium leading-tight">
                      Madhavi Ma'am & Crew In action
                    </h4>
                    
                    <span className="text-xs text-[#b76e79] font-sans font-bold leading-normal border border-pink-baby/60 bg-pink-pastel/40 px-4 py-3 rounded-xl uppercase tracking-wider block">
                      OWNER PHOTO OR TEAM PHOTO HERE
                    </span>

                    <p className="text-[10px] text-gray-400 font-light">
                      Landscape or portrait showing Madhavi Ma'am with high-end tools in Thane West premises.
                    </p>
                  </div>

                  <div className="text-center font-cursive text-xl text-[#b76e79] font-medium mt-2">
                    "Creating real smiles, one transformation at a time"
                  </div>
                </div>
              </div>

            </div>

            {/* Horizontal row of 3-4 small glass cards inside About */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {[
                { title: "Bridal Specialist", desc: "Expert in complex South/North Indian and modern fusion bridal aesthetics.", icon: "Sparkles" },
                { title: "Friendly & Warm Team", desc: "Super supportive staff dedicated entirely to making you comfortable.", icon: "Smile" },
                { title: "Ultra-Premium Products", desc: "Strictly authenticated luxurious personal care brands. Safe for skin.", icon: "Heart" },
                { title: "Hygienic Comfortable Studio", desc: "Strict hygiene protocol, air-conditioned and peaceful surroundings.", icon: "Shield" }
              ].map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel p-6 rounded-2xl border border-white hover:border-pink-baby/60 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-pink-pastel/60 text-[#b76e79] flex items-center justify-center mb-4 border border-white">
                    <Icon name={card.icon} className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#4e342e] mb-1.5">
                    {card.title}
                  </h4>
                  <p className="text-xs text-[#8d6e63] leading-relaxed font-light">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* ==================== 3. SERVICES SECTION ==================== */}
        <section id="services" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1 bg-pink-pastel/60 text-[#b76e79] font-medium text-xs tracking-wider uppercase px-3 py-1 rounded-full font-sans mb-3">
              <Icon name="Sparkle" className="w-3.5 h-3.5" />
              <span>Glamorous Menu</span>
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#4e342e]">
              Our Highly Requested <span className="text-shimmer italic font-semibold">Glam Services</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#8d6e63] font-light">
              Premium salon styling and bespoke makeover packages made with extreme hygiene standards in Thane. Tap any service to discuss with us.
            </p>
          </div>

          {/* Grid of glassmorphism service cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {SERVICES.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.08, type: "spring", stiffness: 100, damping: 15 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="bg-white/90 backdrop-blur-md p-8 sm:p-9 rounded-[32px] border border-pink-pastel/60 shadow-[0_10px_35px_-8px_rgba(183,110,121,0.06)] relative group cursor-pointer hover:shadow-[0_20px_50px_-10px_rgba(183,110,121,0.22)] hover:border-[#b76e79]/30 transition-all duration-500 flex flex-col justify-between"
              >
                {srv.popular && (
                  <div className="absolute top-5 right-5 bg-gradient-to-r from-[#b76e79] to-[#d4a5a5] text-white text-[9px] tracking-widest font-extrabold uppercase py-1 px-3 rounded-full shadow-md shadow-pink-200/50 z-10">
                    👑 POPULAR
                  </div>
                )}

                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#fff0f3] text-[#b76e79] flex items-center justify-center border border-pink-pastel/80 mb-6 group-hover:bg-[#ffccd5] group-hover:scale-110 transition-all duration-300">
                    <Icon name={srv.iconName === "Heart" ? "Heart" : srv.iconName} className="w-6 h-6" />
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4e342e] group-hover:text-[#b76e79] transition-colors duration-300 mb-3.5 leading-snug">
                    {srv.name}
                  </h3>

                  <p className="text-sm font-light text-[#8d6e63] leading-relaxed mb-8">
                    {srv.description}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#b76e79] uppercase tracking-wider mt-auto group-hover:text-[#4e342e] transition-colors duration-300">
                  <span>CONTACT FOR SERVICE QUOTE</span>
                  <Icon name="ArrowRight" className="w-3.5 h-3.5 translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ==================== 4. BRIDAL EXPERIENCE SECTION ==================== */}
        <section id="journey" className="py-24 bg-gradient-to-b from-[#ffe5ec]/20 via-[#fffbfa]/30 to-[#fceade]/15 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <div className="max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1 bg-pink-pastel/60 text-[#b76e79] font-medium text-xs tracking-wider uppercase px-3 py-1 rounded-full font-sans mb-3">
                <Icon name="Clock" className="w-3.5 h-3.5" />
                <span>The Magic Timeline</span>
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif text-[#4e342e]">
                Your Beautiful <span className="text-[#b76e79] italic font-semibold">Bridal Experience</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#8d6e63] font-light">
                From luxury discussion to walking down the mandap, how Madhavi Ma'am and team prep your fairytale.
              </p>
            </div>

            {/* Timeline Cards Container */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-6xl mx-auto text-left">
              {TIMELINE.map((step, idx) => (
                <motion.div
                  key={step.stepNumber}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel p-6 rounded-2xl border border-white shadow-sm hover:border-[#b76e79]/30 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between relative"
                >
                  {/* Decorative timeline pointer dotted lines */}
                  {idx < 4 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 border-t-2 border-dotted border-pink-baby/50 z-0 pointer-events-none" />
                  )}

                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#b76e79] text-white flex items-center justify-center text-sm font-bold shadow-md mb-4 font-mono">
                      0{step.stepNumber}
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#4e342e] mb-2 leading-tight">
                      {step.title}
                    </h3>

                    <p className="text-xs text-[#8d6e63] font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <div className="w-8 h-8 rounded-full bg-pink-pastel/40 flex items-center justify-center text-[#b76e79]">
                      <Icon name={step.iconName} className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Highlighted Quote style text */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 inline-block glass-panel-heavy px-8 py-5 rounded-2xl border border-white/60 max-w-3xl mx-auto shadow-sm"
            >
              <p className="font-serif text-xl sm:text-2xl text-[#b76e79] italic font-semibold">
                “We handle everything with absolute care, listening ears, and extreme patience, so you can simply relax and enjoy your fairy-tale day.”
              </p>
              <span className="block mt-2 text-xs uppercase font-mono tracking-widest text-gray-500">
                — Madhavi Ma'am & Crew, Thane West
              </span>
            </motion.div>

          </div>
        </section>

        {/* ==================== 5. GALLERY SECTION (MODULAR) ==================== */}
        <GallerySection />

        {/* ==================== 6. REVIEWS & TESTIMONIALS (MODULAR) ==================== */}
        <ReviewSection />

        {/* ==================== 7. PACKAGES / PRICING TEASER ==================== */}
        <section id="packages" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1 bg-pink-pastel/60 text-[#b76e79] font-medium text-xs tracking-wider uppercase px-3 py-1 rounded-full font-sans mb-3">
              <Icon name="Award" className="w-3.5 h-3.5" />
              <span>Perfect Bundles</span>
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#4e342e]">
              Bridal & <span className="text-[#b76e79] italic font-semibold">Party Packages</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#8d6e63] font-light">
              We focus on delivering high-end custom value. Pricing varies based on requirements, travel, and custom makeups. Contact us for a custom quotation.
            </p>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass-panel p-6 rounded-3xl border border-white/80 shadow-sm flex flex-col justify-between hover:border-[#b76e79]/40 hover:-translate-y-1.5 transition-all duration-400 relative"
              >
                {pkg.badge && (
                  <div className="absolute top-4 right-4 bg-pink-baby text-[#b76e79] text-[9px] tracking-widest font-bold uppercase py-0.5 px-2.5 rounded-full z-10 border border-white/60">
                    {pkg.badge}
                  </div>
                )}

                <div>
                  <h3 className="font-serif text-xl font-bold text-[#4e342e] mb-2 leading-snug">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-[#8d6e63] leading-relaxed mb-4 font-light">
                    {pkg.description}
                  </p>

                  <div className="border-t border-b border-pink-pastel/30 py-4 my-4">
                    <span className="text-[#b76e79] font-serif italic text-lg block font-medium">
                      “Contact us for best quote”
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono block mt-1">
                      No surprise charges · Customized per looks
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-6">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs text-[#8d6e63] font-light leading-snug">
                        <Icon name="Check" className="w-3.5 h-3.5 text-[#b76e79] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <a
                    href="#contact"
                    className="w-full inline-flex py-3 rounded-xl text-center items-center justify-center font-bold text-xs btn-rose-gold tracking-widest uppercase cursor-pointer"
                  >
                    Request Details
                  </a>
                  <a
                    href={`https://wa.me/${STUDIO_INFO.whatsapp}?text=Hi%20Madhavi%20Ma'am!%20I'd%20love%20to%20get%20pricing%20details%20for:*${encodeURIComponent(pkg.name)}*`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="w-full inline-flex py-2 rounded-xl text-center items-center justify-center text-xs font-semibold glass-panel border-[#ffe5ec] hover:border-pink-baby text-[#b76e79] uppercase tracking-widest cursor-pointer hover:bg-pink-pastel/30"
                  >
                    WhatsApp Chat
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ==================== 8. WHY CHOOSE US ==================== */}
        <section id="why" className="py-24 bg-gradient-to-t from-[#fffbfa]/40 to-[#ffe5ec]/25 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1 bg-pink-pastel/60 text-[#b76e79] font-medium text-xs tracking-wider uppercase px-3 py-1 rounded-full font-sans mb-3">
                <Icon name="Heart" className="w-3.5 h-3.5" />
                <span>Why Choose Glamorous</span>
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif text-[#4e342e]">
                Why Thane Brides <span className="text-[#b76e79] italic font-semibold">Trust Glamorous</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#8d6e63] font-light">
                We make beauty painless and luxury comforting. Here's what makes us the top makeup spot in Ambica Nagar.
              </p>
            </div>

            {/* Why points grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {WHY_CHOOSE_US.map((point, idx) => (
                <motion.div
                  key={point.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="glass-panel p-6 sm:p-8 rounded-2xl border border-white hover:border-[#b76e79]/30 hover:scale-[1.01] transition-all duration-300 flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-pink-pastel text-[#b76e79] flex items-center justify-center shrink-0 border border-white shadow-sm">
                    <Icon name={point.iconName} className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#4e342e] mb-1.5 leading-snug">
                      {point.title}
                    </h3>
                    <p className="text-xs text-[#8d6e63] font-light leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 9. LOCATION, MAP & TIMINGS ==================== */}
        <section id="location" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1 bg-pink-pastel/60 text-[#b76e79] font-medium text-xs tracking-wider uppercase px-3 py-1 rounded-full font-sans mb-3">
              <Icon name="MapPin" className="w-3.5 h-3.5" />
              <span>Studio Map</span>
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#4e342e]">
              Visit Us in <span className="text-[#b76e79] italic font-semibold">Thane West</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#8d6e63] font-light">
              Convenient, clean, and fully-equipped, structured inside Ambica Nagar next to Hindustan Hotel. Plenty of parking and safety.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
            {/* Timings and address detail info card */}
            <div className="lg:col-span-4 flex flex-col justify-between glass-panel p-8 rounded-3xl border border-white/60">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Icon name="MapPin" className="w-5 h-5 text-[#b76e79]" />
                    <h3 className="font-serif text-xl font-bold text-[#4e342e]">Our Location</h3>
                  </div>
                  <p className="text-sm font-light text-[#5d4037] leading-relaxed font-sans">
                    {STUDIO_INFO.address}
                  </p>
                </div>

                <div className="border-t border-pink-pastel/30 pt-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon name="Clock" className="w-5 h-5 text-[#b76e79]" />
                    <h3 className="font-serif text-xl font-bold text-[#4e342e]">Studio Timings</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-[#5d4037] font-light font-sans">
                    <li className="flex justify-between font-medium">
                      <span>{STUDIO_INFO.timings.weekdays}</span>
                    </li>
                    <li className="flex justify-between text-red-500 font-medium font-mono text-xs">
                      <span>{STUDIO_INFO.timings.weekend}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action buttons inside location card */}
              <div className="space-y-2 pt-6">
                <a
                  href={STUDIO_INFO.gmapsLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="w-full inline-flex py-3 px-4 rounded-xl items-center justify-center gap-2 text-center text-xs font-bold btn-rose-gold tracking-widest uppercase cursor-pointer"
                >
                  <Icon name="Map" className="w-4 h-4" />
                  <span>Get Directions (Google Maps)</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${STUDIO_INFO.phone}`}
                    className="inline-flex py-3 px-2 rounded-xl items-center justify-center gap-1.5 text-center text-xs font-semibold glass-panel border-[#ffe5ec] hover:border-pink-baby text-gray-700 uppercase"
                  >
                    <Icon name="Phone" className="w-4 h-4 text-[#b76e79]" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={`https://wa.me/${STUDIO_INFO.whatsapp}?text=Hello%20Madhavi%20Ma'am!%20I%20am%20outside%20the%2520salon%20or%20need%20directions.`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex py-3 px-2 rounded-xl items-center justify-center gap-1.5 text-center text-xs font-semibold glass-panel border-[#ffe5ec] hover:border-pink-baby text-emerald-600 uppercase"
                  >
                    <Icon name="MessageCircle" className="w-4 h-4 fill-emerald-600 text-transparent" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded maps location */}
            <a
              href={STUDIO_INFO.gmapsLink}
              target="_blank"
              rel="noreferrer noopener"
              className="lg:col-span-8 h-[380px] lg:h-auto min-h-[350px] rounded-3xl overflow-hidden glass-panel p-2 shadow-inner relative block group cursor-pointer transition-all duration-300 hover:scale-[1.01] hover:shadow-xl hover:border-[#b76e79]/30"
              title="Click to open route in Google Maps"
            >
              {/* Overlay elements for beautiful glass hover effect */}
              <div className="absolute inset-0 bg-[#b76e79]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 rounded-2xl pointer-events-none" />
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-[#b76e79] text-white text-[11px] font-bold tracking-widest uppercase py-2.5 px-5 rounded-full shadow-lg z-25 flex items-center gap-1.5 opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 whitespace-nowrap">
                <Icon name="MapPin" className="w-4 h-4 animate-bounce" />
                <span>Open in Google Maps</span>
              </div>
              <iframe
                title="Glamorous Makeup Studio Map Address Location near Hindustan Hotel Thane"
                className="w-full h-full rounded-2xl border border-white pointer-events-none"
                loading="lazy"
                src="https://maps.google.com/maps?q=near+Hindustan+Hotel,+Ambica+Nagar,+Wagle+Industrial+Estate,+Thane+West,+Thane,+Maharashtra+400604&t=&z=16&ie=UTF8&iwloc=&output=embed"
              />
            </a>
          </div>
        </section>

        {/* ==================== 10. CONTACT & BOOKING SECTION ==================== */}
        <section id="contact" className="py-24 bg-gradient-to-b from-[#fffbfa]/30 to-[#ffe5ec]/25 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
              
              {/* Left text with quick info */}
              <div className="lg:col-span-5 space-y-6">
                <span className="inline-flex items-center gap-1 bg-pink-pastel/60 text-[#b76e79] font-medium text-xs tracking-wider uppercase px-3 py-1 rounded-full font-sans">
                  <Icon name="Heart" className="w-3.5 h-3.5" />
                  <span>Enquire Today</span>
                </span>
                <h2 className="text-4xl sm:text-5xl font-serif text-[#4e342e] leading-tight">
                  Book Your <br />
                  <span className="text-shimmer italic font-semibold">Bridal Consultation</span>
                </h2>
                <p className="text-base sm:text-lg text-[#8d6e63] font-light leading-relaxed">
                  Have questions about trial looks? Or need an urgent slot booking for your family group? Drop your details and Madhavi Ma'am will directly review your requirement.
                </p>

                {/* Direct info cards */}
                <div className="space-y-4 pt-4 text-sm font-sans">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-pink-pastel/70 text-[#b76e79] shadow-sm">
                      <Icon name="Phone" className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400">Direct Call</p>
                      <a href={`tel:${STUDIO_INFO.phone}`} className="text-[#3d3434] font-semibold hover:text-[#b76e79] duration-300">
                        {STUDIO_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-pink-pastel/70 text-emerald-600 shadow-sm">
                      <Icon name="MessageCircle" className="w-5 h-5 fill-emerald-600 text-transparent" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400">Instant Chat</p>
                      <a
                        href={`https://wa.me/${STUDIO_INFO.whatsapp}?text=Hi%20Madhavi%20Ma'am!%20I'd%20like%20to%20discuss%20a%20bridal/makeup%20booking.`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-[#3d3434] font-semibold hover:text-emerald-600 duration-300"
                      >
                        Start WhatsApp Discussion
                      </a>
                    </div>
                  </div>

                  {/* Social media connections */}
                  <div className="pt-4 border-t border-pink-pastel/40">
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-widest mb-3">
                      Follow our transitions on Instagram
                    </p>
                    <a
                      href={STUDIO_INFO.instagramUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-tr from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white font-bold text-xs tracking-wider uppercase rounded-xl shadow-md hover:scale-105 duration-300"
                    >
                      <Icon name="Instagram" className="w-4 h-4" />
                      <span>@glamorous_makeup_studio_thane</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right text beautiful Form (MODULAR) */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* ==================== 11. FOOTER ==================== */}
      <footer className="relative bg-[#fff0f3] border-t border-pink-baby/30 py-16 px-4 sm:px-6 lg:px-8 z-20">
        <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-white/40 to-transparent pointer-events-none z-0" />
        
        <div className="relative max-w-7xl mx-auto z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-pink-baby/20 pb-12">
          
          {/* Logo brand */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-pink-baby/80 shadow-inner">
                <Icon name="Sparkles" className="w-4 h-4 text-[#b76e79]" />
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight text-gray-900 block leading-none">
                  Glamorous Studio
                </span>
                <span className="font-cursive text-sm text-[#b76e79] font-medium block leading-none -mt-1">
                  by Madhavi Ma'am
                </span>
              </div>
            </div>
            
            <p className="text-xs font-light text-gray-600 max-w-sm leading-relaxed">
              Premium salon styling and bespoke makeover packages made with extreme hygiene standards, patience, and love in Thane, Maharashtra.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-bold text-[#b76e79] uppercase tracking-wider mb-3">Links</p>
              <ul className="space-y-2 text-xs font-medium text-gray-600 uppercase tracking-widest font-sans">
                <li><a href="#home" className="hover:text-[#b76e79] transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-[#b76e79] transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-[#b76e79] transition-colors">Services</a></li>
                <li><a href="#gallery" className="hover:text-[#b76e79] transition-colors">Gallery</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-[#b76e79] uppercase tracking-wider mb-3">Connect</p>
              <ul className="space-y-2 text-xs font-medium text-gray-600 uppercase tracking-widest font-sans">
                <li><a href="#reviews" className="hover:text-[#b76e79] transition-colors">Reviews</a></li>
                <li><a href="#packages" className="hover:text-[#b76e79] transition-colors">Packages</a></li>
                <li><a href="#location" className="hover:text-[#b76e79] transition-colors">Location</a></li>
                <li><a href="#contact" className="hover:text-[#b76e79] transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Insta connect list */}
          <div className="md:col-span-3 text-left">
            <p className="text-xs font-bold text-[#b76e79] uppercase tracking-wider mb-3">Thane Premises</p>
            <p className="text-xs text-gray-500 leading-relaxed font-light mb-4">
              near Hindustan Hotel, Ambica Nagar, Wagle Industrial Estate, Thane West.
            </p>
            <div className="flex gap-3">
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-pink-baby/70 text-gray-700 hover:text-pink-600 hover:scale-105 transition-all shadow-sm cursor-pointer"
                aria-label="Visit Instagram Profile"
              >
                <Icon name="Instagram" className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer noopener"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-pink-baby/70 text-gray-700 hover:text-emerald-500 hover:scale-105 transition-all shadow-sm cursor-pointer"
                aria-label="Start WhatsApp Chat"
              >
                <Icon name="MessageCircle" className="w-5 h-5 fill-emerald-500 text-transparent" />
              </a>
              <a
                href={`tel:${STUDIO_INFO.phone}`}
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-pink-baby/70 text-gray-700 hover:text-[#b76e79] hover:scale-105 transition-all shadow-sm cursor-pointer"
                aria-label="Call Phone Number"
              >
                <Icon name="Phone" className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Legal and credits */}
        <div className="relative max-w-7xl mx-auto z-10 flex flex-col sm:flex-row justify-between items-center pt-8 text-center sm:text-left text-[11px] text-gray-500 font-light gap-4 font-sans">
          <p>© {new Date().getFullYear()} Glamorous Makeup Studio & Salon. All rights reserved.</p>
          <div className="flex flex-wrap gap-2.5 justify-center uppercase tracking-widest font-semibold text-gray-600">
            <span>Women-owned</span>
            <span>·</span>
            <span>LGBTQ+ Friendly</span>
            <span>·</span>
            <span>Based in Thane West</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
