"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { testimonials } from "@/data/testimonials";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  // Show 3 cards in a ring approach on desktop
  const visible = [
    testimonials[(active - 1 + testimonials.length) % testimonials.length],
    testimonials[active],
    testimonials[(active + 1) % testimonials.length],
  ];

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e] to-[#070c18]" />
      <div className="absolute left-0 bottom-0 w-[600px] h-[400px] bg-gradient-radial from-blue-600/[0.07] to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="section-label">Client Love</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            What Clients <span className="gradient-text">Say</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Don&apos;t take my word for it—here&apos;s what business owners and
            marketing leaders have to say about working with me.
          </p>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Desktop: 3-card view */}
          <div className="hidden lg:grid grid-cols-3 gap-6 mb-10">
            {visible.map((t, i) => {
              const isFeatured = i === 1;
              return (
                <motion.div
                  key={`${t.id}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className={`glass-card p-7 rounded-2xl relative flex flex-col transition-all duration-300 ${
                    isFeatured
                      ? "border-blue-500/30 scale-105 shadow-[0_0_40px_rgba(59,130,246,0.15)]"
                      : "opacity-70"
                  }`}
                >
                  {isFeatured && (
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
                  )}

                  <Quote className="w-8 h-8 text-blue-500/30 mb-4" />

                  <p className="text-slate-300 text-sm leading-relaxed flex-1 mb-6">
                    &ldquo;{t.review}&rdquo;
                  </p>

                  <div>
                    <StarRow count={t.rating} />
                    <div className="flex items-center gap-3 mt-4">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {t.avatar}
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">{t.name}</p>
                        <p className="text-slate-500 text-xs">{t.role}, {t.company}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile: single card */}
          <div className="lg:hidden mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-5 sm:p-7 rounded-2xl border border-blue-500/20"
              >
                <Quote className="w-8 h-8 text-blue-500/30 mb-4" />
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  &ldquo;{testimonials[active].review}&rdquo;
                </p>
                <StarRow count={testimonials[active].rating} />
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {testimonials[active].avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{testimonials[active].name}</p>
                    <p className="text-slate-500 text-xs">
                      {testimonials[active].role}, {testimonials[active].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full glass-card border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/40 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active ? "w-6 bg-blue-500" : "w-2 bg-white/20"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full glass-card border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/40 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
