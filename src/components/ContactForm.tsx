import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STUDIO_INFO } from '../data';
import Icon from './Icons';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    occasion: 'Bridal',
    date: '',
    time: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMsg('Please enter your lovely Name & Phone number so we can consult with you! 💕');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  // Generate elegant WhatsApp message URL to let the bride instantly start their chat
  const getWhatsAppMessageUrl = () => {
    const textMessage = `Hello Madhavi Ma'am! I would like to book an appointment for:
🌸 *Glamorous Makeup Studio Booking* 🌸
• *Name:* ${formData.name}
• *Phone:* ${formData.phone}
• *Occasion:* ${formData.occasion}
• *Preferred Date:* ${formData.date || 'TBD'}
• *Preferred Time:* ${formData.time || 'TBD'}
• *Notes/Requirements:* ${formData.message || 'None'}

Please confirm my slots! Thank you.`;

    const encodedText = encodeURIComponent(textMessage);
    return `https://wa.me/${STUDIO_INFO.whatsapp}?text=${encodedText}`;
  };

  return (
    <div className="glass-panel-heavy p-8 sm:p-10 rounded-3xl border border-white/80 shadow-xl relative overflow-hidden">
      {/* Decorative floral bg elements */}
      <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-pink-baby/20 filter blur-xl" />
      <div className="absolute -bottom-12 -left-12 w-24 h-24 rounded-full bg-peach-pastel/30 filter blur-xl" />

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="booking-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5 relative z-10"
          >
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-xl bg-orange-50 border border-orange-200 text-xs text-[#b76e79] font-medium font-sans flex items-center gap-2"
              >
                <Icon name="Sparkle" className="w-4 h-4 text-[#b76e79] animate-spin-slow shrink-0" />
                <span>{errorMsg}</span>
              </motion.div>
            )}

            <div>
              <label htmlFor="booking-name" className="block text-xs font-semibold text-[#5d4037] uppercase tracking-widest mb-1.5 font-sans">
                Full Name <span className="text-[#b76e79]">*</span>
              </label>
              <input
                id="booking-name"
                type="text"
                required
                placeholder="E.g., Priya Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-white/70 border border-pink-baby/40 rounded-xl focus:ring-2 focus:ring-[#b76e79]/30 focus:border-[#b76e79] outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 font-sans"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-phone" className="block text-xs font-semibold text-[#5d4037] uppercase tracking-widest mb-1.5 font-sans">
                  Phone Number <span className="text-[#b76e79]">*</span>
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  placeholder="E.g., 9833445566"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-white/70 border border-pink-baby/40 rounded-xl focus:ring-2 focus:ring-[#b76e79]/30 focus:border-[#b76e79] outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 font-sans"
                />
              </div>

              <div>
                <label htmlFor="booking-occasion" className="block text-xs font-semibold text-[#5d4037] uppercase tracking-widest mb-1.5 font-sans">
                  Occasion Type
                </label>
                <select
                  id="booking-occasion"
                  value={formData.occasion}
                  onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                  className="w-full px-4 py-3 bg-white/70 border border-pink-baby/40 rounded-xl focus:ring-2 focus:ring-[#b76e79]/30 focus:border-[#b76e79] outline-none transition-all duration-300 text-gray-700 font-sans"
                >
                  <option value="Bridal">Royal Bridal Look</option>
                  <option value="Engagement">Engagement / Roka</option>
                  <option value="Reception">reception makeover</option>
                  <option value="Sangeet / Mehendi">Sangeet / Mehendi Look</option>
                  <option value="Party Guest">Party & Festive Guest</option>
                  <option value="Eyebrow Lamination">Brows & Lash Service</option>
                  <option value="Other">Other Salon Pamper</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-date" className="block text-xs font-semibold text-[#5d4037] uppercase tracking-widest mb-1.5 font-sans">
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 bg-white/70 border border-pink-baby/40 rounded-xl focus:ring-2 focus:ring-[#b76e79]/30 focus:border-[#b76e79] outline-none transition-all duration-300 text-[#5d4037] font-sans"
                />
              </div>

              <div>
                <label htmlFor="booking-time" className="block text-xs font-semibold text-[#5d4037] uppercase tracking-widest mb-1.5 font-sans">
                  Preferred Time
                </label>
                <input
                  id="booking-time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-3 bg-white/70 border border-pink-baby/40 rounded-xl focus:ring-2 focus:ring-[#b76e79]/30 focus:border-[#b76e79] outline-none transition-all duration-300 text-[#5d4037] font-sans"
                />
              </div>
            </div>

            <div>
              <label htmlFor="booking-message" className="block text-xs font-semibold text-[#5d4037] uppercase tracking-widest mb-1.5 font-sans">
                Tell us your Dream look
              </label>
              <textarea
                id="booking-message"
                rows={3}
                placeholder="E.g., I have my reception at Thane. Looking for a soft dewy HD makeup look with an elegant high bun..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-white/70 border border-pink-baby/40 rounded-xl focus:ring-2 focus:ring-[#b76e79]/30 focus:border-[#b76e79] outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 font-sans resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl font-medium btn-rose-gold text-lg cursor-pointer flex items-center justify-center gap-2 group transition-all"
            >
              <span>Send Enquiry</span>
              <Icon name="Send" className="w-5 h-5 group-hover:translate-x-1 duration-300" />
            </button>

            <p className="text-center text-[11px] text-[#8d6e63] font-light mt-2 font-sans">
              ✨ Free consultations · We get back to brides within a few hours.
            </p>
          </motion.form>
        ) : (
          <motion.div
            key="success-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 px-2 relative z-10"
          >
            <div className="w-20 h-20 rounded-full bg-pink-pastel text-[#b76e79] flex items-center justify-center mx-auto mb-6 shadow-inner animate-bounce">
              <Icon name="Heart" className="w-10 h-10 fill-current text-[#b76e79]" />
            </div>

            <h3 className="text-3xl font-serif text-[#4e342e] mb-3">
              Thank You, Beautiful!
            </h3>
            
            <p className="text-[#8d6e63] font-light max-w-sm mx-auto mb-8 leading-relaxed">
              We have saved your inquiry. Madhavi Ma'am and our bridal consultants are excited to craft your perfect look!
            </p>

            <div className="space-y-3">
              <a
                href={getWhatsAppMessageUrl()}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex w-full items-center justify-center gap-2.5 py-4 px-6 rounded-xl font-medium btn-pink-glow text-[#3d3434] hover:scale-105 active:scale-95 duration-300 shadow-md cursor-pointer text-sm sm:text-base border border-[#ffccd5]"
              >
                <Icon name="MessageCircle" className="w-5 h-5 text-emerald-600 fill-emerald-600" />
                <span>Confirm Instantly via WhatsApp 💬</span>
              </a>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '',
                    phone: '',
                    occasion: 'Bridal',
                    date: '',
                    time: '',
                    message: ''
                  });
                }}
                className="text-xs text-gray-500 hover:text-[#b76e79] underline block mx-auto cursor-pointer font-light transition-all"
              >
                Go back & edit details
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
