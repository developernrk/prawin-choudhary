"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { blogPosts } from "@/data/blog";
import * as Icons from "lucide-react";
import { ArrowRight, Clock } from "lucide-react";

type IconName = keyof typeof Icons;

function getIcon(name: string) {
  const Icon = Icons[name as IconName] as React.ElementType;
  return Icon || Icons.FileText;
}

const categoryColors: Record<string, string> = {
  "SEO Strategy":   "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "AI & SEO":       "bg-violet-500/10 text-violet-400 border-violet-500/20",
  "Technical SEO":  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "Local SEO":      "bg-amber-500/10 text-amber-400 border-amber-500/20",
  "E-commerce SEO": "bg-sky-500/10 text-sky-400 border-sky-500/20",
};

export default function BlogSection() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="blog" className="section-padding relative overflow-hidden bg-[#070c18]">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-gradient-radial from-violet-600/[0.06] to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 sm:mb-16 gap-4 sm:gap-6"
        >
          <div>
            <span className="section-label">Insights</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-3">
              Latest <span className="gradient-text">Articles</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-xl">
              Practical SEO guides, industry insights, and expert strategies
              to help you grow your organic presence.
            </p>
          </div>
          <button className="shrink-0 flex items-center gap-2 px-5 py-2.5 border border-white/10 hover:border-blue-500/40 text-slate-400 hover:text-white text-sm font-medium rounded-xl transition-all">
            View All Articles
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => {
            const Icon = getIcon(post.icon);
            const catColor = categoryColors[post.category] ?? "bg-blue-500/10 text-blue-400 border-blue-500/20";

            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 36 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="group glass-card glass-card-hover p-6 rounded-2xl cursor-pointer flex flex-col"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-white/[0.08] flex items-center justify-center mb-5 group-hover:from-blue-500/30 transition-all">
                  <Icon className="w-6 h-6 text-blue-400" />
                </div>

                {/* Category + read time */}
                <div className="flex items-center gap-2 mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${catColor}`}>
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-slate-500 text-xs">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="font-display text-base font-bold text-white leading-snug mb-3 flex-1 group-hover:text-blue-300 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                  <span className="text-slate-600 text-xs">{post.date}</span>
                  <div className="flex items-center gap-1 text-blue-400 text-xs font-medium group-hover:gap-2 transition-all">
                    Read More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
