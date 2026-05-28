import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data';
import Icon from './Icons';

export default function ReviewSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section id="reviews" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden z-10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        {/* Stat highlight */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-white/60 mb-4 text-[#b76e79] font-medium text-sm"
        >
          <Icon name="Star" className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>5.0 Rating · 190+ Verified Google Reviews</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-serif text-[#4e342e] hover:scale-[1.01] transition-transform duration-300"
        >
          Client Love & <span className="text-[#b76e79] italic font-semibold">Brides' Feedback</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-base sm:text-lg text-[#8d6e63] font-light"
        >
          Check out real feedback from our Thane West salon. We pride ourselves on clean, natural, and beautiful work that makes you glow!
        </motion.p>
      </div>

      {/* Interactive Carousel */}
      <div className="relative max-w-4xl mx-auto z-10">
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full bg-gradient-to-br from-white via-pink-blush/40 to-pink-pastel/15 p-8 sm:p-11 rounded-[32px] border border-[#ffeed1] sm:border-pink-baby/30 relative shadow-[0_20px_50px_-15px_rgba(183,110,121,0.15)] overflow-hidden"
            >
              {/* Luxury gold glow highlight top bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-pink-pastel via-rose-gold to-[#fcd99a]" />

              {/* Decorative sparkles in corner */}
              <div className="absolute top-6 left-6 text-pink-baby opacity-20 hover:opacity-40 duration-300">
                <Icon name="Sparkles" className="w-8 h-8 animate-pulse" />
              </div>

              {/* Giant floating quotation mark for luxurious branding */}
              <div className="absolute top-4 right-8 text-9xl text-pink-pastel/40 font-serif font-black pointer-events-none select-none">
                “
              </div>

              <div className="flex items-center gap-1.5 mb-5 relative z-10">
                {Array.from({ length: REVIEWS[currentIndex].rating }).map((_, i) => (
                  <span key={i} className="inline-block transform hover:scale-125 duration-300">
                    <Icon name="Star" className="w-5 h-5 text-[#f5a623] fill-[#f5a623] drop-shadow-[0_2px_4px_rgba(245,166,35,0.4)]" />
                  </span>
                ))}
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#f5a623] font-bold ml-2 bg-yellow-50 px-2 py-0.5 rounded-full border border-yellow-100">
                  Flawless 5.0
                </span>
              </div>

              <p className="text-lg sm:text-2xl text-[#4e342e] leading-relaxed font-serif font-normal italic mb-8 relative z-10">
                "{REVIEWS[currentIndex].text}"
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-pink-pastel/40 pt-6 relative z-10">
                <div className="flex items-center gap-3.5">
                  {/* Girly Initial Avatar with Pink Blossom Gradient */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#ffe5ec] to-[#f3e5f5] text-[#b76e79] border-2 border-white flex items-center justify-center font-serif text-lg font-bold shadow-md shadow-[#b76e79]/15 shrink-0">
                    {REVIEWS[currentIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-[#4e342e] font-bold flex items-center gap-1.5">
                      <span>{REVIEWS[currentIndex].name}</span>
                      <span className="text-xs" title="Verified Beautiful Bride">
                        {REVIEWS[currentIndex].serviceUsed.toLowerCase().includes('bridal') ? '👑' : '🌸'}
                      </span>
                    </h4>
                    <p className="text-xs text-[#8d6e63] font-sans font-medium tracking-wide flex items-center gap-1">
                      <Icon name="CheckCircle2" className="w-3.5 h-3.5 text-emerald-400 fill-emerald-50" />
                      <span>Verified Client · Thane West</span>
                    </p>
                  </div>
                </div>
                <div className="bg-pink-pastel/55 px-4.5 py-1.5 rounded-full text-xs text-[#b76e79] font-bold tracking-wide font-sans w-max shadow-sm border border-white">
                  ✨ {REVIEWS[currentIndex].serviceUsed}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-6 mt-8">
          <button
            onClick={prevReview}
            aria-label="Previous service review"
            className="w-12 h-12 rounded-full bg-white/80 border border-[#ffccd5]/60 hover:bg-[#ffe5ec]/50 hover:border-[#b76e79] text-[#b76e79] flex items-center justify-center shadow-sm transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <Icon name="ChevronLeft" className="w-5 h-5" />
          </button>
          
          <div className="flex gap-2">
            {REVIEWS.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to review index ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentIndex ? 'w-8 bg-[#b76e79] scale-110 shadow-[0_2px_8px_rgba(183,110,121,0.4)]' : 'w-2.5 bg-[#ffccd5]/60 hover:bg-[#b76e79]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextReview}
            aria-label="Next service review"
            className="w-12 h-12 rounded-full bg-white/80 border border-[#ffccd5]/60 hover:bg-[#ffe5ec]/50 hover:border-[#b76e79] text-[#b76e79] flex items-center justify-center shadow-sm transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <Icon name="ChevronRight" className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Grid of the remaining reviews for desktop readability to build solid conversion rate */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
        {REVIEWS.map((review, idx) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, type: "spring", stiffness: 80 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bg-white/85 p-7 rounded-[28px] border border-pink-pastel/50 shadow-[0_8px_30px_rgba(183,110,121,0.04)] hover:shadow-[0_15px_45px_rgba(183,110,121,0.14)] hover:border-[#b76e79]/30 hover:bg-white transition-all duration-500 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-1.5 mb-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i}>
                      <Icon name="Star" className="w-4 h-4 text-[#f5a623] fill-[#f5a623]" />
                    </span>
                  ))}
                </div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#b76e79] bg-pink-50 px-2 py-0.5 rounded">
                  Verified Bride
                </span>
              </div>
              <p className="text-[#5d4037] text-sm font-light leading-relaxed italic mb-6">
                "{review.text}"
              </p>
            </div>
            <div className="border-t border-pink-pastel/30 pt-4 flex justify-between items-center mt-auto">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ffe5ec] to-[#f3e5f5] text-[#b76e79] flex items-center justify-center font-serif text-xs font-bold border border-white">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <span className="font-serif text-[#4e342e] text-sm font-bold block leading-none mb-1">
                    {review.name}
                  </span>
                  <span className="text-[9px] text-[#8d6e63] font-mono tracking-widest uppercase block leading-none">
                     Thane Client
                  </span>
                </div>
              </div>
              <span className="text-[9px] bg-pink-pastel/50 px-2.5 py-1 rounded-full text-[#b76e79] font-semibold tracking-wide border border-white">
                {review.serviceUsed.split(' ')[0]} Look
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
