"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { caseStudies } from "@/data/caseStudies";
import { TrendingUp, ChevronRight, X, ArrowUpRight } from "lucide-react";

const colorMap: Record<
  string,
  { badge: string; metric: string; topBar: string; glow: string }
> = {
  blue:    { badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",    metric: "text-blue-400",    topBar: "bg-blue-500",    glow: "group-hover:border-blue-500/30 group-hover:shadow-[0_8px_40px_rgba(59,130,246,0.15)]" },
  emerald: { badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", metric: "text-emerald-400", topBar: "bg-emerald-500", glow: "group-hover:border-emerald-500/30 group-hover:shadow-[0_8px_40px_rgba(16,185,129,0.15)]" },
  violet:  { badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",  metric: "text-violet-400",  topBar: "bg-violet-500",  glow: "group-hover:border-violet-500/30 group-hover:shadow-[0_8px_40px_rgba(139,92,246,0.15)]" },
  amber:   { badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",    metric: "text-amber-400",    topBar: "bg-amber-500",    glow: "group-hover:border-amber-500/30 group-hover:shadow-[0_8px_40px_rgba(245,158,11,0.15)]" },
  sky:     { badge: "bg-sky-500/10 text-sky-400 border-sky-500/20",          metric: "text-sky-400",      topBar: "bg-sky-500",      glow: "group-hover:border-sky-500/30 group-hover:shadow-[0_8px_40px_rgba(14,165,233,0.15)]" },
  rose:    { badge: "bg-rose-500/10 text-rose-400 border-rose-500/20",        metric: "text-rose-400",     topBar: "bg-rose-500",     glow: "group-hover:border-rose-500/30 group-hover:shadow-[0_8px_40px_rgba(244,63,94,0.15)]" },
};

export default function CaseStudiesSection() {
  const { ref, isVisible } = useScrollReveal(0.08);
  const [selected, setSelected] = useState<(typeof caseStudies)[0] | null>(
    null
  );

  return (
    <section
      id="case-studies"
      className="section-padding relative overflow-hidden bg-[#070c18]"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-80 bg-gradient-radial from-blue-600/[0.07] to-transparent pointer-events-none" />

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="section-label">Proven Results</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Case <span className="gradient-text">Studies</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Real results for real businesses. Tap any card to see the full
            story.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {caseStudies.map((cs, i) => {
            const c = colorMap[cs.color] ?? colorMap.blue;
            return (
              <motion.div
                key={cs.id}
                initial={{ opacity: 0, y: 36 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onClick={() => setSelected(cs)}
                className={`group glass-card p-5 sm:p-6 cursor-pointer relative overflow-hidden border border-white/[0.06] rounded-2xl transition-all duration-300 hover:-translate-y-1 ${c.glow}`}
              >
                {/* Colored top bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-0.5 ${c.topBar} opacity-50 group-hover:opacity-100 transition-opacity`}
                />

                {/* Industry + arrow */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${c.badge}`}
                  >
                    {cs.industry}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors shrink-0" />
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-white mb-1">
                  {cs.company}
                </h3>

                {/* Primary metric */}
                <div className={`font-display text-3xl sm:text-4xl font-black ${c.metric} my-3`}>
                  {cs.primaryValue}
                </div>
                <p className="text-slate-500 text-xs font-medium mb-4">
                  {cs.primaryMetric}
                </p>

                {/* Results rows */}
                <div className="space-y-2 border-t border-white/[0.06] pt-4">
                  {cs.results.slice(0, 3).map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-slate-400 text-xs leading-tight">
                        {r.label}
                      </span>
                      <span className={`text-xs font-bold ${c.metric} shrink-0`}>
                        {r.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-slate-500 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-1 text-blue-400 text-xs font-medium">
                  <TrendingUp className="w-3.5 h-3.5" />
                  View Full Case Study
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
              onClick={() => setSelected(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 40 }}
              transition={{ type: "spring", bounce: 0.18, duration: 0.4 }}
              className="fixed inset-x-3 inset-y-6 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-xl lg:max-w-2xl max-h-[92vh] overflow-y-auto z-50 glass-card p-6 sm:p-8 rounded-3xl"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between mb-6 gap-4">
                <div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${(colorMap[selected.color] ?? colorMap.blue).badge}`}
                  >
                    {selected.industry}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-3">
                    {selected.company}
                  </h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-colors shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Challenge
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {selected.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Solution
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {selected.solution}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Results
                  </h4>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {selected.results.map((r) => (
                      <div
                        key={r.label}
                        className="text-center p-3 bg-white/[0.04] rounded-xl border border-white/[0.06]"
                      >
                        <div
                          className={`font-display text-lg sm:text-xl font-black ${(colorMap[selected.color] ?? colorMap.blue).metric}`}
                        >
                          {r.value}
                        </div>
                        <div className="text-slate-500 text-[10px] mt-1 leading-tight">
                          {r.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
