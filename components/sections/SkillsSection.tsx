"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { seoSkills, tools } from "@/data/skills";
import * as Icons from "lucide-react";

type IconName = keyof typeof Icons;

function getIcon(name: string) {
  const Icon = Icons[name as IconName] as React.ElementType;
  return Icon || Icons.Wrench;
}

function SkillBar({
  skill,
  shouldAnimate,
  index,
}: {
  skill: (typeof seoSkills)[0];
  shouldAnimate: boolean;
  index: number;
}) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
        <span className="text-slate-400 text-sm font-bold">
          {skill.percentage}%
        </span>
      </div>
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: shouldAnimate ? `${skill.percentage}%` : "0%" }}
          transition={{
            duration: 1.4,
            delay: index * 0.15,
            ease: "easeOut",
          }}
          style={{
            background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#070c18] to-[#0a0f1e]" />
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-gradient-radial from-violet-600/[0.06] to-transparent pointer-events-none" />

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
          <span className="section-label">Expertise</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Skills &amp; <span className="gradient-text">Tools</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            A powerful toolkit of SEO skills and industry-leading platforms to
            deliver data-driven results at every stage.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* ── Skills / Progress bars ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-6 sm:mb-8 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Icons.TrendingUp className="w-4 h-4 text-blue-400" />
              </div>
              SEO Proficiency
            </h3>
            <div className="space-y-5 sm:space-y-6">
              {seoSkills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  shouldAnimate={isVisible}
                  index={i}
                />
              ))}
            </div>
          </motion.div>

          {/* ── Tools grid ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-6 sm:mb-8 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                <Icons.Wrench className="w-4 h-4 text-violet-400" />
              </div>
              Tools &amp; Platforms
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tools.map((tool, i) => {
                const Icon = getIcon(tool.icon);
                return (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="glass-card glass-card-hover p-4 flex items-center gap-3 cursor-default"
                  >
                    <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-blue-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-white text-sm font-medium leading-tight truncate">
                        {tool.name}
                      </p>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        {tool.category}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Certifications */}
            <div className="mt-6 glass-card p-4 sm:p-5 rounded-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Certifications &amp; Expertise
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Google Analytics Certified",
                  "Google Ads Certified",
                  "HubSpot SEO Certified",
                  "Semrush SEO Toolkit",
                  "Ahrefs Certified",
                ].map((cert) => (
                  <span
                    key={cert}
                    className="text-xs text-slate-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1.5 rounded-full flex items-center gap-1.5"
                  >
                    <Icons.BadgeCheck className="w-3 h-3 text-blue-400 shrink-0" />
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
