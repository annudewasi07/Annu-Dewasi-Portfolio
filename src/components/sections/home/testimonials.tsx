"use client";

import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import PhraseAnimation from "@/components/common/phrase-reveal";
import {
  GraduationCap,
  Award,
  BookOpen,
  Briefcase,
  Star,
  Check,
} from "lucide-react";

const CATEGORIES = [
  { id: "education", label: "Education", icon: GraduationCap, emoji: "🎓" },
  { id: "certs", label: "Certifications", icon: Award, emoji: "🏆" },
  { id: "skills", label: "Skills", icon: BookOpen, emoji: "📚" },
  { id: "experience", label: "Experience", icon: Briefcase, emoji: "💼" },
  { id: "goals", label: "Future Goals", icon: Star, emoji: "⭐" },
] as const;

type CatId = (typeof CATEGORIES)[number]["id"];

const SKILLS = [
  { name: "C Programming", level: 95 },
  { name: "Problem Solving", level: 70 },
  { name: "Java", level: 55 },
  { name: "AI Fundamentals", level: 40 },
];

const EXPERIENCE = [
  { title: "AI-Powered Web Applications", desc: "Built intelligent full-stack tools" },
  { title: "Full Stack Project Development", desc: "End-to-end product delivery" },
  { title: "Google Cloud Learning", desc: "Cloud fundamentals & services" },
  { title: "DSA & Competitive Programming", desc: "Problem-solving practice" },
];

const GOALS = [
  "Become proficient in Java",
  "Master Data Structures & Algorithms",
  "Build impactful AI applications",
  "Secure a Software Development Internship",
  "Contribute to Open Source",
];

const CERTS = [
  "Google Cloud",
  "Microsoft",
  "Simplilearn",
  "Wadhwani Foundation",
];

function SkillBar({ name, level, active }: { name: string; level: number; active: boolean }) {
  return (
    <div className="mb-4">
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="text-white/80">{name}</span>
        <span className="font-mono text-primary">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-red-500 shadow-[0_0_12px_rgba(225,29,42,0.5)]"
          initial={{ width: 0 }}
          animate={{ width: active ? `${level}%` : 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "0px 0px -100px 0px" });
  const headerInView = useInView(headerRef, { once: true, margin: "0px 0px -60px 0px" });
  const [active, setActive] = useState<CatId>("education");

  return (
    <motion.section
      ref={sectionRef}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="relative flex w-full flex-col items-center justify-center py-24 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10 opacity-50" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] -z-20 opacity-50" />

      <div ref={headerRef} className="container relative z-10 mb-12 px-6 text-center mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-4 w-fit rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-medium text-primary uppercase tracking-widest"
        >
          My Journey
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
          animate={headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            <PhraseAnimation phrase="Built  Through  Curiosity" className="" />
            <span className="block">
              <PhraseAnimation phrase="Achievements  &  Growth" className="text-primary" />
            </span>
          </h3>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={headerInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="mx-auto mt-6 h-px max-w-xs bg-linear-to-r from-primary/60 via-primary/20 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
        >
          Every milestone represents continuous learning, consistency, and the
          passion to become a better software engineer.
        </motion.p>
      </div>

      {/* Circle selector */}
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 mb-10 px-4">
        {CATEGORIES.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={`
                group flex flex-col items-center gap-2 transition-all
              `}
            >
              <div
                className={`
                  flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full
                  border text-xl transition-all duration-300
                  ${
                    isActive
                      ? "border-primary bg-primary/20 shadow-[0_0_24px_rgba(225,29,42,0.35)] scale-110"
                      : "border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10"
                  }
                `}
              >
                <span>{cat.emoji}</span>
              </div>
              <span
                className={`text-[10px] font-mono uppercase tracking-wider ${
                  isActive ? "text-primary" : "text-white/40"
                }`}
              >
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Glass content card */}
      <div className="relative w-full max-w-3xl mx-auto px-4">
        {/* Red corner brackets */}
        <div className="pointer-events-none absolute -left-1 -top-1 h-8 w-8 border-l-2 border-t-2 border-primary/60" />
        <div className="pointer-events-none absolute -right-1 -top-1 h-8 w-8 border-r-2 border-t-2 border-primary/60" />
        <div className="pointer-events-none absolute -bottom-1 -left-1 h-8 w-8 border-b-2 border-l-2 border-primary/60" />
        <div className="pointer-events-none absolute -bottom-1 -right-1 h-8 w-8 border-b-2 border-r-2 border-primary/60" />

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-10 backdrop-blur-md min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {active === "education" && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-1">Anurag University</h4>
                  <p className="text-primary font-mono text-sm tracking-wide mb-6">
                    B.Tech Computer Science Engineering
                  </p>
                  <ul className="space-y-3 text-white/70 text-sm">
                    <li>• Current Year: <span className="text-white">2nd Year</span></li>
                    <li>• CGPA: <span className="text-primary font-semibold">9.9</span></li>
                    <li className="pt-2">Focus Areas:</li>
                    <li className="flex flex-wrap gap-2 pt-1">
                      {["C Programming", "Java", "Data Structures", "AI Fundamentals"].map(
                        (t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
                          >
                            {t}
                          </span>
                        ),
                      )}
                    </li>
                  </ul>
                </div>
              )}

              {active === "certs" && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">Professional Certifications</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CERTS.map((c) => (
                      <div
                        key={c}
                        className="rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-primary/40 hover:bg-white/10"
                      >
                        <Award className="mb-2 h-5 w-5 text-primary" />
                        <p className="font-medium text-white text-sm">{c}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {active === "skills" && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">Technical Skills</h4>
                  {SKILLS.map((s) => (
                    <SkillBar key={s.name} name={s.name} level={s.level} active={active === "skills"} />
                  ))}
                </div>
              )}

              {active === "experience" && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">Hands-on Experience</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {EXPERIENCE.map((e) => (
                      <div
                        key={e.title}
                        className="rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-primary/40"
                      >
                        <Briefcase className="mb-2 h-5 w-5 text-primary" />
                        <p className="font-medium text-white text-sm mb-1">{e.title}</p>
                        <p className="text-xs text-white/50">{e.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {active === "goals" && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">2026 Goals</h4>
                  <ul className="space-y-3">
                    {GOALS.map((g, i) => (
                      <motion.li
                        key={g}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
                          <Check className="h-3 w-3 text-primary" />
                        </span>
                        <span className="text-sm text-white/80">{g}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
};

export default Testimonials;
