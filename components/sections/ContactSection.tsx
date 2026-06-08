"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Link,
  Mail,
  MessageCircle,
  Calendar,
  Send,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const contactOptions = [
  {
    icon: Link,
    label: "LinkedIn",
    description: "Connect professionally",
    href: "https://linkedin.com/in/prawinchoudhary",
    color: "text-sky-400",
    bg: "bg-sky-500/10 border-sky-500/20",
  },
  {
    icon: Mail,
    label: "Email",
    description: "hello@prawinchoudhary.com",
    href: "mailto:hello@prawinchoudhary.com",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    description: "Quick chat",
    href: "https://wa.me/919999999999",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    icon: Calendar,
    label: "Calendly",
    description: "Book a free call",
    href: "https://calendly.com/prawinchoudhary",
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
  },
];

const industries = [
  "E-commerce", "Healthcare", "Real Estate", "SaaS", "Education",
  "Finance", "Travel", "Manufacturing", "Legal", "Local Business", "Other",
];

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", company: "", industry: "", details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would POST to an API route
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#070c18] to-[#0a0f1e]" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-80 bg-gradient-radial from-blue-600/[0.1] to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="section-label">Get In Touch</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Let&apos;s Grow Your{" "}
            <span className="gradient-text">Organic Traffic</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Ready to turn your website into a lead generation machine through
            organic search? Let&apos;s talk about your goals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left: Contact options */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="glass-card p-6 rounded-2xl mb-6">
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Free SEO Consultation
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Book a free 30-minute strategy call to discuss your SEO goals,
                current challenges, and how I can help you grow.
              </p>
              <a
                href="https://calendly.com/prawinchoudhary"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]"
              >
                <Calendar className="w-4 h-4" />
                Book a Free Call
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Contact channels */}
            <div className="space-y-3">
              {contactOptions.map(({ icon: Icon, label, description, href, color, bg }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 glass-card glass-card-hover rounded-xl group"
                >
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${bg}`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{label}</p>
                    <p className="text-slate-500 text-xs">{description}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white ml-auto transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 rounded-2xl text-center h-full flex flex-col items-center justify-center"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  Message Sent!
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Thanks for reaching out. I&apos;ll review your project details and
                  get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card p-5 sm:p-8 rounded-2xl space-y-4 sm:space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="text-slate-400 text-xs font-medium mb-2 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-slate-600 text-sm outline-none focus:border-blue-500/60 focus:bg-white/[0.06] transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-slate-400 text-xs font-medium mb-2 block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-slate-600 text-sm outline-none focus:border-blue-500/60 focus:bg-white/[0.06] transition-all"
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="text-slate-400 text-xs font-medium mb-2 block">
                    Company / Website
                  </label>
                  <input
                    type="text"
                    placeholder="Your company or website URL"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-slate-600 text-sm outline-none focus:border-blue-500/60 focus:bg-white/[0.06] transition-all"
                  />
                </div>

                {/* Industry */}
                <div>
                  <label className="text-slate-400 text-xs font-medium mb-2 block">
                    Industry
                  </label>
                  <div className="relative">
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-4 py-3 pr-10 rounded-xl bg-[#0d1526] border border-white/[0.08] text-slate-300 text-sm outline-none focus:border-blue-500/60 transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Select your industry</option>
                      {industries.map((ind) => (
                        <option key={ind} value={ind} className="bg-[#0d1526]">{ind}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                      <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label className="text-slate-400 text-xs font-medium mb-2 block">
                    Project Details *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your SEO goals, current challenges, and what you want to achieve..."
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-slate-600 text-sm outline-none focus:border-blue-500/60 focus:bg-white/[0.06] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] active:scale-[0.98] group"
                >
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  Send Message
                </button>

                <p className="text-slate-600 text-xs text-center">
                  I typically respond within 24 hours. Your details are kept private.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
