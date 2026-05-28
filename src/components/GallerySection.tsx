import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import Icon from './Icons';

export default function GallerySection() {
  const [filter, setFilter] = useState<'all' | 'bridal' | 'party' | 'lashes-brows' | 'hair'>('all');
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const filteredItems = filter === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-pastel/60 text-[#b76e79] font-medium text-xs tracking-wider uppercase font-sans mb-3"
        >
          <Icon name="Sparkles" className="w-4 h-4 animate-spin-slow" />
          <span>Our Portfolio Portfolio</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-serif text-[#4e342e]"
        >
          Before & After <span className="text-[#b76e79] italic font-semibold">Glam Gallery</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-base sm:text-lg text-[#8d6e63] font-light"
        >
          Real, unfiltered transformations done with absolute comfort in Thane. Flip through categories to see the magic.
        </motion.p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {(['all', 'bridal', 'party', 'lashes-brows', 'hair'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 sm:px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? 'btn-rose-gold scale-105 shadow-md'
                  : 'glass-panel border-white/60 text-gray-600 hover:text-[#b76e79] hover:border-pink-baby'
              }`}
            >
              {cat === 'all' && 'All Looks'}
              {cat === 'bridal' && 'Bridal Makeovers'}
              {cat === 'party' && 'Festive / Guest'}
              {cat === 'lashes-brows' && 'Lashes & Eyebrows'}
              {cat === 'hair' && 'Hair Styling'}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry-like Grid of Elegant Placeholders */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-panel border-dashed border-pink-baby/70 border-2 p-4 flex flex-col justify-between hover:shadow-xl group transition-all cursor-pointer bg-gradient-to-br from-white/60 to-pink-pastel/20 text-center"
              onClick={() => setActiveItem(item.id)}
            >
              {/* Category flag */}
              <div className="self-start bg-[#b76e79] text-white font-mono text-[10px] tracking-widest uppercase px-3 py-1 rounded-full z-10 shadow-sm">
                {item.category}
              </div>

              {/* Central Graphic Placeholders */}
              <div className="my-auto flex flex-col items-center justify-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-pink-pastel text-[#b76e79] flex items-center justify-center border border-white shadow-inner group-hover:scale-110 group-hover:bg-[#ffccd5] transition-all duration-500">
                  <Icon name="Smile" className="w-8 h-8 opacity-85 text-[#b76e79]" />
                </div>
                
                <p className="text-xs text-[#8d6e63] font-mono tracking-wider">
                  IMAGE PLACEHOLDER
                </p>

                <p className="text-[#4e342e] font-serif font-semibold text-lg leading-snug group-hover:text-[#b76e79] transition-colors duration-300">
                  {item.title}
                </p>

                <div className="px-4 py-3 border border-pink-baby/40 bg-white/50 backdrop-blur-sm rounded-xl">
                  <p className="text-xs text-[#b76e79] font-medium uppercase tracking-widest font-sans leading-relaxed">
                    {item.placeholderText}
                  </p>
                </div>
              </div>

              {/* Bottom indicator */}
              <div className="flex justify-center items-center gap-2 mt-2 py-1 bg-white/20 rounded-full w-full">
                <Icon name="Sparkle" className="w-3 h-3 text-[#b76e79] animate-pulse" />
                <span className="text-[10px] uppercase font-semibold text-gray-500 tracking-wider font-sans">
                  Tap to expand look
                </span>
              </div>

              {/* Premium Hover Overlay Grid overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#b76e79]/85 via-pink-baby/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-8 text-left text-white z-20">
                <p className="text-xs font-mono uppercase tracking-widest text-[#ffccd5]">
                  Let the bride glow
                </p>
                <h3 className="font-serif text-2xl font-bold mt-1 shadow-sm leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs font-light text-pink-blush mt-2">
                  Double tap to upload customized before/after files in editor.
                </p>
                <div className="flex items-center gap-2 mt-4 font-sans font-semibold text-xs border border-white/40 bg-white/10 px-4 py-2 rounded-full w-max backdrop-blur-md">
                  <span>View Look</span>
                  <Icon name="ArrowRight" className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Expand Full Modal Dialog */}
      <AnimatePresence>
        {activeItem && (() => {
          const matched = GALLERY_ITEMS.find(x => x.id === activeItem);
          if (!matched) return null;
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#4e342e]/85 backdrop-blur-md p-4 cursor-zoom-out"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg glass-panel-heavy rounded-3xl border-2 border-white p-8 relative overflow-hidden text-center cursor-default bg-gradient-to-tr from-[#ffe5ec] to-[#fceade]"
              >
                <button
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 flex items-center justify-center hover:bg-[#b76e79] hover:text-white transition-all cursor-pointer shadow-sm"
                >
                  <Icon name="X" className="w-5 h-5" />
                </button>

                <div className="w-16 h-16 rounded-full bg-pink-pastel text-[#b76e79] flex items-center justify-center mx-auto mb-4 border border-white">
                  <Icon name="Sparkles" className="w-8 h-8" />
                </div>

                <div className="bg-[#b76e79] text-white text-[10px] tracking-widest uppercase px-3 py-1 rounded-full w-max mx-auto mb-2 font-mono">
                  {matched.category} Look Preview
                </div>

                <h3 className="font-serif text-2xl text-[#4e342e] font-semibold mb-2">
                  {matched.title}
                </h3>

                <div className="my-6 border-2 border-dashed border-[#b76e79]/30 rounded-2xl py-12 px-6 bg-white/50">
                  <p className="text-sm text-[#b76e79] font-mono tracking-widest uppercase mb-1">
                    [ OWNER FILE INPUT ]
                  </p>
                  <p className="text-xs text-[#8d6e63] font-light max-w-xs mx-auto mb-4">
                    Replace this area in <code className="bg-pink-pastel/50 px-1 py-0.5 rounded font-mono">src/data.ts</code> with your photo URL to showcase live masterworks!
                  </p>
                  <span className="text-[#b76e79] font-serif italic text-base block font-medium">
                    "{matched.placeholderText}"
                  </span>
                </div>

                <p className="text-xs text-[#8d6e63] font-light font-sans">
                  ✨ Perfect for HD Bridal Shoot, Wagle Estate Salon Portfolio
                </p>

                <div className="flex gap-4 justify-center mt-6">
                  <a
                    href="#contact"
                    onClick={() => setActiveItem(null)}
                    className="px-6 py-2.5 rounded-full text-xs font-semibold btn-rose-gold uppercase tracking-wider text-white"
                  >
                    Inquire for this look
                  </a>
                  <button
                    onClick={() => setActiveItem(null)}
                    className="px-6 py-2.5 rounded-full text-xs font-semibold glass-panel border-[#b76e79]/30 text-gray-700 uppercase tracking-wider hover:bg-pink-pastel"
                  >
                    Close Portfolio
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
