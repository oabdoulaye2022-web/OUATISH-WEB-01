import React, { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { ChevronLeft, ChevronRight, Star, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function TestimonialSlider() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevTestimonial = () => {
    setActiveIdx(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActiveIdx(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const test = TESTIMONIALS[activeIdx];

  return (
    <div className="w-full max-w-3xl mx-auto bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden" id="testimonials-accent-slider">
      {/* Absolute graphic background element matching Ouattish folder booklet art */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-[#BE185D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-52 h-52 bg-[#F4A300]/5 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="p-3 bg-slate-800 rounded-full mb-6 text-[#F4A300]">
          <MessageSquare className="w-6 h-6" />
        </span>

        {/* Testimonials Slides */}
        <div className="min-h-[180px] flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {/* Star counts */}
              <div className="flex justify-center gap-1">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F4A300] text-[#F4A300]" />
                ))}
              </div>

              <blockquote className="text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl text-slate-100 font-sans italic">
                “{test.content}”
              </blockquote>

              <div className="flex items-center justify-center gap-3.5 pt-4">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-12 h-12 rounded-full border-2 border-[#F4A300] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <cite className="not-italic font-black text-xs text-white uppercase tracking-wider block">
                    {test.name}
                  </cite>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mt-0.5">
                    {test.role} • {test.date}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Manual Slides Controls */}
        <div className="flex items-center justify-between w-full border-t border-slate-800/80 pt-6">
          <div className="text-[10px] uppercase font-bold tracking-widest text-[#F4A300] bg-slate-800/80 px-2.5 py-1 rounded">
            Recommandation facebook certifiée
          </div>

          <div className="flex gap-2">
            <button
              onClick={prevTestimonial}
              className="p-2 border border-slate-800 hover:border-slate-700 bg-slate-800/40 hover:bg-slate-800 text-gray-300 rounded-lg cursor-pointer transition"
              aria-label="Avis précédent"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2 border border-slate-800 hover:border-slate-700 bg-slate-800/40 hover:bg-slate-800 text-gray-300 rounded-lg cursor-pointer transition"
              aria-label="Avis suivant"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
