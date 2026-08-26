"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  GraduationCap,
  Code2,
  Target,
  Star,
  Quote,
  User,
} from "lucide-react";

const FLOATING_STATS = [
  {
    icon: GraduationCap,
    label: "CGPA",
    value: "9.9",
  },
  {
    icon: Code2,
    label: "Current Focus",
    value: "AI + Java\n+ DSA",
  },
  {
    icon: Target,
    label: "Goal",
    value: "Full Stack\nDeveloper",
  },
];

const BOTTOM_BAR = [
  {
    icon: GraduationCap,
    label: "Education",
    title: "B.Tech CSE",
    sub: "2nd Year",
  },
  {
    icon: Code2,
    label: "Currently Learning",
    title: "Java + AI",
    sub: "Exploring the future",
  },
  {
    icon: Target,
    label: "Focus",
    title: "AI | DSA | Web Dev",
    sub: "Building. Learning. Growing.",
  },
  {
    icon: Star,
    label: "Goal",
    title: "Full Stack Developer",
    sub: "Creating impact through code",
  },
];

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: 2 + ((i * 13) % 96),
  top: 4 + ((i * 19) % 92),
  size: 1 + (i % 3) * 0.7,
  duration: 4.5 + (i % 8),
  delay: (i * 0.31) % 6,
}));

const NETWORK_NODES = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: 10 + ((i * 23) % 80),
  top: 15 + ((i * 29) % 70),
  duration: 6 + (i % 5),
  delay: i * 0.4,
}));

export default function IntroPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const pageScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const pageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const portraitX = useTransform(scrollYProgress, [0, 1], [0, -30]);

  // Mouse tilt on portrait
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 120, damping: 14 });
  const springY = useSpring(rotY, { stiffness: 120, damping: 14 });

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotY.set(x * 12);
    rotX.set(-y * 12);
  };

  const handleCardLeave = () => {
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.section
      ref={sectionRef}
      id="intro"
      style={{ scale: pageScale, opacity: pageOpacity }}
      className="relative w-full min-h-screen overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Ambient red gradient breathing */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          opacity: [0.12, 0.2, 0.12],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(ellipse at 70% 40%, rgba(255,45,85,0.18) 0%, transparent 55%)",
        }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{
          background:
            "radial-gradient(ellipse at 20% 80%, rgba(255,45,85,0.1) 0%, transparent 45%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.55)_100%)]" />

      {/* Diagonal light beams */}
      <motion.div
        className="pointer-events-none absolute -right-20 top-0 h-[120%] w-[40%] rotate-12 opacity-30"
        style={{
          background:
            "linear-gradient(105deg, transparent 30%, rgba(255,45,85,0.08) 50%, transparent 70%)",
        }}
        animate={{ x: [0, 40, 0], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating red particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="pointer-events-none absolute rounded-full bg-[#FF2D55]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -28, 0],
            x: [0, (p.id % 2 === 0 ? 6 : -6), 0],
            opacity: [0.12, 0.55, 0.12],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Faint network light nodes */}
      {NETWORK_NODES.map((n) => (
        <motion.span
          key={`net-${n.id}`}
          className="pointer-events-none absolute h-[2px] w-[2px] rounded-full bg-[#FF2D55]/40"
          style={{
            left: `${n.left}%`,
            top: `${n.top}%`,
            boxShadow: "0 0 8px 2px rgba(255,45,85,0.25)",
          }}
          animate={{
            opacity: [0.15, 0.5, 0.15],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: n.duration,
            delay: n.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Pulsing circular accent (cursor-like element) */}
      <motion.div
        className="pointer-events-none absolute left-[48%] top-[42%] z-[5] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF2D55]/30 md:block"
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.35, 0.6, 0.35],
          borderColor: [
            "rgba(255,45,85,0.25)",
            "rgba(255,45,85,0.5)",
            "rgba(255,45,85,0.25)",
          ],
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute inset-2 rounded-full bg-[#FF2D55]/15"
          animate={{ opacity: [0.2, 0.45, 0.2] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto flex min-h-screen max-w-[1400px] flex-col justify-center px-6 py-24 md:px-12 lg:px-16 xl:px-20"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1.15fr] lg:gap-8 xl:gap-14">
          {/* ── LEFT ── */}
          <div className="flex flex-col items-start">
            {/* Quote badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-md"
            >
              <Quote className="h-3.5 w-3.5 text-[#FF2D55]" />
              <span className="text-xs text-white/70 md:text-sm">
                Avoid or just undertake it!
              </span>
            </motion.div>

            {/* Label */}
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.35em] text-[#FF2D55]/70"
            >
              <span className="inline-block h-px w-5 bg-[#FF2D55]/60" />
              Introducing
            </motion.p>

            {/* Heading — word-by-word luxury animation */}
            <div className="relative">
              {/* Floating glow behind name */}
              <motion.div
                className="pointer-events-none absolute -left-4 -top-4 -z-10 h-[120%] w-[110%] rounded-full"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(255,45,85,0.22) 0%, transparent 70%)",
                  filter: "blur(28px)",
                }}
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                  scale: [1, 1.06, 1],
                }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* "Hi I'm" — soft blur + upward slide */}
              <motion.h1
                initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem]"
              >
                Hi I&apos;m
              </motion.h1>

              {/* "Annu" — glowing red gradient sweep L→R */}
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.55 }}
                className="relative overflow-hidden text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem]"
                style={{
                  color: "#FF2D55",
                  textShadow: "0 0 40px rgba(255,45,85,0.45)",
                }}
              >
                <motion.span
                  className="inline-block"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  Annu
                </motion.span>
                {/* Sweep highlight overlay */}
                <motion.span
                  className="pointer-events-none absolute inset-0"
                  initial={{ x: "-100%", opacity: 0 }}
                  animate={{ x: "120%", opacity: [0, 0.7, 0] }}
                  transition={{
                    duration: 0.9,
                    delay: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
                    mixBlendMode: "overlay",
                  }}
                />
              </motion.h1>

              {/* "Dewasi" — split-letter kinetic reveal + neon bloom */}
              <motion.h1
                className="flex text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem]"
                style={{
                  color: "#FF2D55",
                  textShadow:
                    "0 0 40px rgba(255,45,85,0.45), 0 0 80px rgba(255,45,85,0.2)",
                }}
              >
                {"Dewasi".split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    initial={{
                      opacity: 0,
                      y: 40,
                      rotateX: -90,
                      filter: "blur(8px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      duration: 0.55,
                      delay: 0.85 + i * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block origin-bottom"
                    style={{
                      textShadow:
                        "0 0 20px rgba(255,45,85,0.5), 0 0 40px rgba(255,45,85,0.25)",
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.h1>

              {/* Slow shimmer that passes every 4–5s */}
              <motion.div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                aria-hidden
              >
                <motion.div
                  className="absolute inset-y-0 w-[40%]"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
                    mixBlendMode: "overlay",
                  }}
                  animate={{ x: ["-40%", "140%"] }}
                  transition={{
                    duration: 1.4,
                    delay: 3.5,
                    repeat: Infinity,
                    repeatDelay: 3.6,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-md text-sm leading-relaxed text-white/65 md:text-base lg:max-w-lg"
            >
              A passionate Computer Science student and developer dedicated to
              crafting modern,{" "}
              <span className="text-[#FF2D55]">high-performance</span> digital
              experiences through innovative and user-friendly solutions.
            </motion.p>
          </div>

          {/* ── RIGHT ── */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Portrait + cards wrapper — cards sit OUTSIDE the frame */}
            <div className="relative flex items-center gap-5 xl:gap-6">
              {/* Portrait card */}
              <motion.div
                ref={cardRef}
                style={{ x: portraitX, rotateX: springX, rotateY: springY }}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                initial={{ opacity: 0, x: 60, filter: "blur(12px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-[320px] md:max-w-[360px] lg:max-w-[380px]"
              >
                {/* Red glow behind card */}
                <div className="pointer-events-none absolute -inset-8 rounded-[40px] bg-[#FF2D55]/20 blur-3xl" />

                <motion.div
                  animate={{
                    y: [0, -6, 0],
                    scale: [1, 1.025, 1],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative overflow-hidden rounded-[28px] border border-[#FF2D55]/40 bg-black/40 shadow-[0_0_40px_rgba(255,45,85,0.25)]"
                  style={{
                    boxShadow:
                      "0 0 0 1px rgba(255,45,85,0.35), 0 0 40px rgba(255,45,85,0.2), inset 0 0 60px rgba(255,45,85,0.06)",
                  }}
                >
                  {/* Diagonal streaks */}
                  <div
                    className="pointer-events-none absolute inset-0 z-[1] opacity-50"
                    style={{
                      background:
                        "linear-gradient(135deg, transparent 40%, rgba(255,45,85,0.25) 50%, transparent 60%)",
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 z-[1] opacity-30"
                    style={{
                      background:
                        "linear-gradient(150deg, transparent 55%, rgba(255,77,109,0.3) 65%, transparent 75%)",
                    }}
                  />

                  {/* Soft red rim light on hair/shoulders via overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 z-[2]"
                    style={{
                      boxShadow:
                        "inset 0 0 40px 8px rgba(255,45,85,0.15), inset -12px 0 30px rgba(255,45,85,0.12)",
                    }}
                  />

                  <img
                    src="/portrait.png"
                    alt="Annu Dewasi"
                    className="relative z-0 aspect-[3/4] w-full object-cover object-top"
                  />

                  {/* Bottom glass strip */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/50 px-4 py-2.5 backdrop-blur-md">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF2D55]/15">
                      <User className="h-4 w-4 text-[#FF2D55]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Annu Dewasi
                      </p>
                      <p className="text-[11px] text-[#FF2D55]">Developer</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating stat cards — OUTSIDE the photo frame, equal vertical spacing */}
              <div className="relative z-20 hidden flex-col gap-[22px] xl:flex">
                {FLOATING_STATS.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.7 + i * 0.12,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{
                        y: -8,
                        borderColor: "rgba(255,45,85,0.5)",
                        boxShadow: "0 0 28px rgba(255,45,85,0.3)",
                      }}
                      className="group w-[140px] rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-md transition-shadow hover:shadow-[0_0_28px_rgba(255,45,85,0.25)]"
                    >
                      <Icon className="mb-2 h-4 w-4 text-[#FF2D55] transition-transform group-hover:rotate-12" />
                      <p className="font-mono text-[9px] uppercase tracking-wider text-white/40">
                        {s.label}
                      </p>
                      <p className="mt-1 whitespace-pre-line text-sm font-semibold leading-snug text-[#FF2D55]">
                        {s.value}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom info bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/10 md:p-0 md:px-2"
        >
          {BOTTOM_BAR.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3 px-3 py-3 md:px-5 md:py-4"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FF2D55]/30 bg-[#FF2D55]/10">
                  <Icon className="h-4 w-4 text-[#FF2D55]" />
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-white/40">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-white/45">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-10 flex flex-col items-center gap-2"
        >
          <div className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1">
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-[#FF2D55]"
            />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/35">
            Scroll Down
          </span>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
