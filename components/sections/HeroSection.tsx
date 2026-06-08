"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Star,
  TrendingUp,
  Users,
  Globe,
  CheckCircle,
} from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { value: 100, suffix: "+", label: "Projects Completed", icon: CheckCircle },
  { value: 25, suffix: "+", label: "Industries Served", icon: Globe },
  { value: 500, suffix: "K+", label: "Organic Visits", icon: TrendingUp },
  { value: 95, suffix: "%", label: "Client Satisfaction", icon: Star },
];

function StatCounter({
  value,
  suffix,
  label,
  icon: Icon,
  start,
}: {
  value: number;
  suffix: string;
  label: string;
  icon: React.ElementType;
  start: boolean;
}) {
  const count = useCountUp(value, 2200, start);
  return (
    <div className="text-center px-4 py-5 glass-card glass-card-hover h-full flex flex-col items-center justify-center">
      <div className="w-9 h-9 mx-auto mb-3 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
        <Icon className="w-4 h-4 text-blue-400" />
      </div>
      <div className="font-display text-2xl sm:text-3xl font-bold text-white mb-1 leading-none">
        {count}
        <span className="text-blue-400">{suffix}</span>
      </div>
      <p className="text-slate-400 text-[11px] sm:text-xs font-medium leading-tight mt-1">
        {label}
      </p>
    </div>
  );
}

export default function HeroSection() {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const fadeUp = (delay: number = 0) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: "easeOut" as const },
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0a0f1e]"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-radial from-blue-600/20 via-blue-900/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-radial from-violet-600/10 to-transparent pointer-events-none" />

      {/* Floating orbs — hidden on mobile to avoid layout issues */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[10%] w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-blue-600/[0.06] blur-3xl pointer-events-none hidden sm:block"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 left-[5%] w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-violet-600/[0.07] blur-3xl pointer-events-none hidden sm:block"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* ── Text Column ── */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div {...fadeUp(0.1)} className="mb-5 flex justify-center lg:justify-start">
              <span className="badge">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Available for New Projects
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              {...fadeUp(0.2)}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight mb-4"
            >
              Prawin
              <br />
              <span className="gradient-text">Choudhary</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              {...fadeUp(0.3)}
              className="text-lg sm:text-xl lg:text-2xl font-medium text-slate-300 mb-5 leading-snug"
            >
              SEO Specialist Helping Businesses Grow
              <span className="text-blue-400"> Through Organic Search</span>
            </motion.p>

            {/* Description */}
            <motion.p
              {...fadeUp(0.4)}
              className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            >
              I help brands improve rankings, increase qualified traffic, and
              generate more revenue through strategic SEO and digital marketing
              solutions that deliver lasting results.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fadeUp(0.5)}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 mb-10"
            >
              <a
                href="#case-studies"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("case-studies")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] active:scale-95"
              >
                View Case Studies
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/40 text-white font-semibold rounded-xl transition-all duration-200"
              >
                Let&apos;s Work Together
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              {...fadeUp(0.6)}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              <div className="flex -space-x-2">
                {["SM", "RV", "JT", "PK"].map((initials) => (
                  <div
                    key={initials}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 border-2 border-[#0a0f1e] flex items-center justify-center text-[9px] font-bold text-white"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-slate-400 text-xs">
                  Trusted by{" "}
                  <span className="text-white font-semibold">100+ businesses</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── Visual Column (desktop only) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:flex justify-center"
          >
            <div className="relative">
              {/* Profile card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-72 h-72 xl:w-80 xl:h-80 rounded-3xl glass-card border border-white/10 overflow-hidden flex items-center justify-center relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-violet-600/20 to-transparent" />
                <div className="relative z-10 text-center px-6">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.5)]">
                    <TrendingUp className="w-10 h-10 text-white" />
                  </div>
                  <p className="font-display text-lg font-bold text-white">
                    Prawin Choudhary
                  </p>
                  <p className="text-blue-400 text-sm font-medium mt-1">
                    SEO Specialist
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Floating badge — top right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -top-5 -right-6 glass-card px-3 py-2 rounded-xl border border-white/10 whitespace-nowrap"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white text-xs font-semibold">
                    +320% Traffic
                  </span>
                </div>
              </motion.div>

              {/* Floating badge — bottom left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-5 -left-6 glass-card px-3 py-2 rounded-xl border border-white/10 whitespace-nowrap"
              >
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-white text-xs font-semibold">
                    100+ Clients
                  </span>
                </div>
              </motion.div>

              {/* Floating badge — right center */}
              <motion.div
                animate={{ x: [0, -6, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }}
                className="absolute top-1/2 -translate-y-1/2 -right-12 glass-card px-3 py-2 rounded-xl border border-white/10 whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-amber-400">95%</span>
                  <span className="text-slate-400 text-[10px]">Satisfied</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── Stats Grid ── */}
        <div
          ref={statsRef}
          className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={statsVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="h-full"
            >
              <StatCounter {...stat} start={statsVisible} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500 hover:text-blue-400 transition-colors"
      >
        <span className="text-[10px] font-medium tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}
