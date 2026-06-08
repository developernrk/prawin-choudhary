"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { processSteps } from "@/data/process";
import * as Icons from "lucide-react";

type IconName = keyof typeof Icons;

function getIcon(name: string) {
  const Icon = Icons[name as IconName] as React.ElementType;
  return Icon || Icons.Circle;
}

export default function ProcessSection() {
  const { ref, isVisible } = useScrollReveal(0.05);

  return (
    <section
      id="process"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e] to-[#070c18]" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-blue-600/[0.05] to-transparent pointer-events-none" />

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-20"
        >
          <span className="section-label">How I Work</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            The SEO <span className="gradient-text">Process</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            A proven 8-step framework that transforms your search presence from
            the ground up—systematically and sustainably.
          </p>
        </motion.div>

        {/* ── Mobile: vertical list with left line ── */}
        <div className="lg:hidden relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/0 via-blue-500/40 to-blue-500/0" />
          <div className="space-y-6">
            {processSteps.map((step, i) => {
              const Icon = getIcon(step.icon);
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="flex gap-4 pl-0"
                >
                  {/* Step dot */}
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#0d1526] border-2 border-blue-500/50 flex items-center justify-center z-10 relative">
                      <Icon className="w-4 h-4 text-blue-400" />
                    </div>
                  </div>
                  {/* Card */}
                  <div className="flex-1 glass-card p-4 rounded-2xl mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">
                      Step {step.step}
                    </span>
                    <h3 className="font-display text-base font-bold text-white mt-1 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Desktop: alternating two-column ── */}
        <div className="hidden lg:block relative">
          {/* Center vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/0 via-blue-500/40 to-blue-500/0" />

          <div className="space-y-10">
            {processSteps.map((step, i) => {
              const Icon = getIcon(step.icon);
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-6"
                >
                  {/* Left slot */}
                  {isLeft ? (
                    <div className="glass-card glass-card-hover p-6 rounded-2xl text-right">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 block mb-2">
                        Step {step.step}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ) : (
                    <div />
                  )}

                  {/* Center dot */}
                  <div className="w-12 h-12 rounded-full bg-[#0d1526] border-2 border-blue-500/60 flex items-center justify-center shrink-0 z-10 relative">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                      <Icon className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                  </div>

                  {/* Right slot */}
                  {!isLeft ? (
                    <div className="glass-card glass-card-hover p-6 rounded-2xl text-left">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 block mb-2">
                        Step {step.step}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ) : (
                    <div />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
