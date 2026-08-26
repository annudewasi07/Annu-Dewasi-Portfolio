"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const WORDS = ["Code.", "Create.", "Inspire.", "Innovate."];

const AboutScrollSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const wordIndex = useRef(0);
  const charIndex = useRef(0);
  const deleting = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!inView) return;

    const TYPE_MS = 90;
    const DELETE_MS = 50;
    const HOLD_MS = 1400;
    const PAUSE_MS = 400;

    const tick = () => {
      const word = WORDS[wordIndex.current];

      if (!deleting.current) {
        charIndex.current += 1;
        setDisplay(word.slice(0, charIndex.current));

        if (charIndex.current >= word.length) {
          timeoutRef.current = setTimeout(() => {
            deleting.current = true;
            tick();
          }, HOLD_MS);
          return;
        }
        timeoutRef.current = setTimeout(tick, TYPE_MS);
      } else {
        charIndex.current -= 1;
        setDisplay(word.slice(0, Math.max(0, charIndex.current)));

        if (charIndex.current <= 0) {
          deleting.current = false;
          wordIndex.current = (wordIndex.current + 1) % WORDS.length;
          timeoutRef.current = setTimeout(tick, PAUSE_MS);
          return;
        }
        timeoutRef.current = setTimeout(tick, DELETE_MS);
      }
    };

    timeoutRef.current = setTimeout(tick, 500);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [inView]);

  useEffect(() => {
    const id = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(id);
  }, []);

  const particles = useRef(
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: 8 + ((i * 17) % 84),
      top: 10 + ((i * 23) % 80),
      size: 2 + (i % 3),
      delay: (i * 0.4) % 4,
      duration: 6 + (i % 5),
    })),
  ).current;

  return (
    <section
      ref={sectionRef}
      className="who-section relative overflow-hidden"
      style={{
        backgroundColor: "#050505",
        width: "100vw",
        minHeight: "100vh",
        maxWidth: "none",
        margin: 0,
        padding: 0,
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
      }}
    >
      {/* Soft pulsing red ambient glow */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: "min(70vw, 560px)",
          height: "min(50vh, 420px)",
          background:
            "radial-gradient(ellipse at center, rgba(225,29,42,0.22) 0%, rgba(225,29,42,0.06) 45%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          opacity: [0.55, 0.9, 0.55],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(225,29,42,0.06)_100%)]" />

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="pointer-events-none absolute rounded-full bg-primary/40"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -28, 0],
            opacity: [0.15, 0.55, 0.15],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Centered text block — full height flex */}
      <div className="relative z-10 flex h-[100vh] min-h-[100vh] w-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 w-fit rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.3em] text-primary"
        >
          Who I Am
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex min-h-[1.15em] items-baseline justify-center"
          style={{
            fontSize: "clamp(3.5rem, 12vw, 8.5rem)",
            lineHeight: 1.05,
          }}
        >
          <span
            className="font-bold tracking-tight text-white"
            style={{
              textShadow: "0 0 40px rgba(225,29,42,0.35)",
            }}
          >
            {display}
          </span>
          <span
            className="ml-1 inline-block font-light"
            style={{
              color: "oklch(59.71% 0.23 23.86)",
              opacity: showCursor ? 1 : 0,
              textShadow: "0 0 12px rgba(225,29,42,0.8)",
            }}
            aria-hidden
          >
            |
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-white/55 md:text-base"
        >
          Computer Science student passionate about building intelligent
          software, solving real-world problems, and creating meaningful digital
          experiences through AI and full-stack development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">
            Scroll to Play
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-9 w-px bg-gradient-to-b from-white/45 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutScrollSection;
