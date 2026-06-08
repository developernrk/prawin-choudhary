"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { industries } from "@/data/industries";
import * as Icons from "lucide-react";

type IconName = keyof typeof Icons;

function getIcon(name: string) {
  const Icon = Icons[name as IconName] as React.ElementType;
  return Icon || Icons.Globe;
}

const colorMap: Record<
  string,
  { bg: string; border: string; text: string; glow: string }
> = {
  blue:    { bg: "bg-blue-500/10",    border: "border-blue-500/20",    text: "text-blue-400",    glow: "group-hover:border-blue-500/40 group-hover:shadow-[0_8px_32px_rgba(59,130,246,0.15)]" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400", glow: "group-hover:border-emerald-500/40 group-hover:shadow-[0_8px_32px_rgba(16,185,129,0.15)]" },
  amber:   { bg: "bg-amber-500/10",   border: "border-amber-500/20",   text: "text-amber-400",   glow: "group-hover:border-amber-500/40 group-hover:shadow-[0_8px_32px_rgba(245,158,11,0.15)]" },
  violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/20",  text: "text-violet-400",  glow: "group-hover:border-violet-500/40 group-hover:shadow-[0_8px_32px_rgba(139,92,246,0.15)]" },
  sky:     { bg: "bg-sky-500/10",     border: "border-sky-500/20",     text: "text-sky-400",     glow: "group-hover:border-sky-500/40 group-hover:shadow-[0_8px_32px_rgba(14,165,233,0.15)]" },
  green:   { bg: "bg-green-500/10",   border: "border-green-500/20",   text: "text-green-400",   glow: "group-hover:border-green-500/40 group-hover:shadow-[0_8px_32px_rgba(34,197,94,0.15)]" },
  cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/20",    text: "text-cyan-400",    glow: "group-hover:border-cyan-500/40 group-hover:shadow-[0_8px_32px_rgba(6,182,212,0.15)]" },
  orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/20",  text: "text-orange-400",  glow: "group-hover:border-orange-500/40 group-hover:shadow-[0_8px_32px_rgba(249,115,22,0.15)]" },
  rose:    { bg: "bg-rose-500/10",    border: "border-rose-500/20",    text: "text-rose-400",    glow: "group-hover:border-rose-500/40 group-hover:shadow-[0_8px_32px_rgba(244,63,94,0.15)]" },
  indigo:  { bg: "bg-indigo-500/10",  border: "border-indigo-500/20",  text: "text-indigo-400",  glow: "group-hover:border-indigo-500/40 group-hover:shadow-[0_8px_32px_rgba(99,102,241,0.15)]" },
};

export default function IndustriesSection() {
  const { ref, isVisible } = useScrollReveal(0.08);

  return (
    <section
      id="industries"
      className="section-padding relative overflow-hidden bg-[#070c18]"
    >
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-64 bg-gradient-radial from-blue-600/[0.08] to-transparent pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="section-label">Industries</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Industries <span className="gradient-text">Served</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Deep SEO expertise across 25+ industries — tailored strategies that
            understand your market, competitors, and customers.
          </p>
        </motion.div>

        {/* Grid: 2 cols mobile → 3 cols tablet → 5 cols desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {industries.map((industry, i) => {
            const Icon = getIcon(industry.icon);
            const colors = colorMap[industry.color] ?? colorMap.blue;

            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={`group glass-card p-4 sm:p-5 rounded-2xl cursor-default border border-white/[0.06] transition-all duration-300 hover:-translate-y-1 ${colors.glow}`}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-3`}
                >
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <h3 className="font-semibold text-white text-sm mb-1 leading-tight">
                  {industry.name}
                </h3>
                <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-3">
                  {industry.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
