"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Code2,
  FileSearch,
  MapPin,
  FileText,
  BarChart3,
  Zap,
  Coffee,
  ArrowRight,
} from "lucide-react";

const skills = [
  {
    label: "SEO Strategy",
    icon: FileSearch,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    label: "Technical SEO",
    icon: Code2,
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
  },
  {
    label: "Local SEO",
    icon: MapPin,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    label: "Content Marketing",
    icon: FileText,
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
  },
  {
    label: "Analytics & Reporting",
    icon: BarChart3,
    color: "text-sky-400",
    bg: "bg-sky-500/10 border-sky-500/20",
  },
  {
    label: "Lead Generation",
    icon: Zap,
    color: "text-rose-400",
    bg: "bg-rose-500/10 border-rose-500/20",
  },
];

const highlights = [
  { number: "5+", label: "Years" },
  { number: "100+", label: "Projects" },
  { number: "25+", label: "Industries" },
];

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal(0.1);

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e] via-[#0d1526] to-[#0a0f1e]" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-blue-600/[0.08] to-transparent pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left Visual Card ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative glass-card p-6 sm:p-8 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/[0.08] to-transparent pointer-events-none" />
              <div className="relative z-10">
                {/* Avatar + name */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-xl sm:text-2xl font-bold text-white shadow-[0_0_30px_rgba(59,130,246,0.4)] shrink-0">
                    PC
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-2xl font-bold text-white leading-tight">
                      Prawin Choudhary
                    </h3>
                    <p className="text-blue-400 text-xs sm:text-sm font-semibold mt-1 leading-snug">
                      Senior SEO Specialist &amp; Digital Marketing Consultant
                    </p>
                  </div>
                </div>

                <p className="text-slate-400 text-sm italic mb-6">
                  &ldquo;Turning Search Traffic Into Business Growth&rdquo;
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
                  {highlights.map((h) => (
                    <div
                      key={h.label}
                      className="text-center p-2 sm:p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                    >
                      <div className="font-display text-lg sm:text-xl font-bold text-white">
                        {h.number}
                      </div>
                      <div className="text-slate-500 text-[10px] sm:text-xs font-medium mt-0.5">
                        {h.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Status badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-green-400 text-xs font-medium">
                      Open to work
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.04] border border-white/[0.08] rounded-full">
                    <Coffee className="w-3 h-3 text-amber-400" />
                    <span className="text-slate-400 text-xs">5+ years exp.</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Right Content ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            <motion.div variants={item}>
              <span className="section-label">About Me</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-6 leading-tight">
                About <span className="gradient-text">Prawin</span>
              </h2>
            </motion.div>

            <motion.p
              variants={item}
              className="text-slate-400 text-sm sm:text-base leading-relaxed mb-4"
            >
              Prawin Choudhary is an SEO and Digital Marketing Specialist with
              hands-on experience helping businesses across industries improve
              online visibility, attract qualified leads, and build sustainable
              growth through data-driven search strategies.
            </motion.p>

            <motion.p
              variants={item}
              className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8"
            >
              From technical site audits and Core Web Vitals optimisation to
              targeted content strategies and authority link building, Prawin
              delivers end-to-end SEO solutions tailored to each client&apos;s
              unique goals and competitive landscape.
            </motion.p>

            {/* Skills grid */}
            <motion.div variants={item}>
              <p className="text-white font-semibold text-sm mb-4">
                Core Expertise
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {skills.map(({ label, icon: Icon, color, bg }) => (
                  <div
                    key={label}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border ${bg} transition-all duration-200 hover:scale-[1.03]`}
                  >
                    <Icon className={`w-4 h-4 ${color} shrink-0`} />
                    <span className="text-slate-300 text-xs font-medium leading-tight">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div variants={item} className="mt-8">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]"
              >
                Work With Me
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
