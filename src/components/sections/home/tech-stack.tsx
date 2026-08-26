"use client";

import React, { Suspense, useCallback, useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import dynamic from "next/dynamic";
import type { Application, SplineEvent } from "@splinetool/runtime";
import gsap from "gsap";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => null,
});

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Key object names inside skills-keyboard.spline → display info */
const SKILL_MAP: Record<
  string,
  { label: string; desc: string; color: string }
> = {
  js: {
    label: "JavaScript",
    desc: "Interactive web experiences & modern ES features",
    color: "#f0db4f",
  },
  ts: {
    label: "TypeScript",
    desc: "Typed JavaScript for safer, scalable apps",
    color: "#007acc",
  },
  html: {
    label: "HTML5",
    desc: "Semantic structure for the modern web",
    color: "#e34c26",
  },
  css: {
    label: "CSS3",
    desc: "Layouts, animations, and visual design",
    color: "#563d7c",
  },
  react: {
    label: "Java",
    desc: "Object-Oriented Programming",
    color: "#ed8b00",
  },
  nextjs: {
    label: "C",
    desc: "Problem Solving & Fundamentals",
    color: "#a8b9cc",
  },
  tailwind: {
    label: "Tailwind CSS",
    desc: "Utility-first styling at speed",
    color: "#38bdf8",
  },
  nodejs: {
    label: "Node.js",
    desc: "Server-side JavaScript runtime",
    color: "#68a063",
  },
  git: {
    label: "Git",
    desc: "Version control fundamentals",
    color: "#f1502f",
  },
  github: {
    label: "GitHub",
    desc: "Version control & open-source projects",
    color: "#ffffff",
  },
  firebase: {
    label: "Firebase",
    desc: "Auth, database & cloud services",
    color: "#ffca28",
  },
  linux: {
    label: "Linux",
    desc: "Development environment & servers",
    color: "#fcc624",
  },
  postgres: {
    label: "MySQL",
    desc: "Relational data & queries",
    color: "#336791",
  },
  mongodb: {
    label: "MySQL",
    desc: "Relational databases & SQL",
    color: "#336791",
  },
  docker: {
    label: "Data Structures",
    desc: "Algorithms & Data Structures",
    color: "#e11d2a",
  },
  aws: {
    label: "Artificial Intelligence",
    desc: "Intelligent applications & APIs",
    color: "#e11d2a",
  },
  gcp: {
    label: "Python",
    desc: "Scripting, AI & automation",
    color: "#3776ab",
  },
  vercel: {
    label: "Vite",
    desc: "Fast frontend tooling",
    color: "#646cff",
  },
  npm: {
    label: "C Programming",
    desc: "Problem solving & fundamentals",
    color: "#a8b9cc",
  },
  express: {
    label: "Java",
    desc: "Object-Oriented Programming",
    color: "#ed8b00",
  },
  vue: {
    label: "OpenAI APIs",
    desc: "Building with generative AI",
    color: "#10a37f",
  },
  prettier: {
    label: "Figma",
    desc: "UI design & prototyping",
    color: "#f24e1e",
  },
  wordpress: {
    label: "VS Code",
    desc: "Primary development environment",
    color: "#007acc",
  },
  nginx: {
    label: "Next.js",
    desc: "Full-stack React framework",
    color: "#ffffff",
  },
  vim: {
    label: "DSA",
    desc: "Algorithms & Data Structures",
    color: "#e11d2a",
  },
};

const STATS = [
  { label: "CGPA", value: "9.9" },
  { label: "Primary Language", value: "C" },
  { label: "Currently Learning", value: "Java + AI" },
  { label: "Goal", value: "Full Stack Developer" },
];

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: 5 + ((i * 13) % 90),
  top: 8 + ((i * 19) % 85),
  size: 1.5 + (i % 3),
  duration: 5 + (i % 6),
  delay: (i * 0.35) % 4,
}));

/**
 * Reveal every keycap group the Spline scene ships with.
 * In the source project keycaps start hidden and are toggled visible on init.
 */
async function revealAllKeys(app: Application, isMobile: boolean) {
  const all = app.getAllObjects();

  // Generic keycaps
  const keycaps = all.filter((o) => o.name === "keycap");
  // Desktop / mobile specific groups
  const desktop = all.filter((o) => o.name === "keycap-desktop");
  const mobile = all.filter((o) => o.name === "keycap-mobile");

  if (isMobile) {
    mobile.forEach((k) => {
      k.visible = true;
    });
    desktop.forEach((k) => {
      k.visible = false;
    });
  } else {
    desktop.forEach((k) => {
      k.visible = true;
    });
    mobile.forEach((k) => {
      k.visible = false;
    });
  }

  // Named skill keys (js, react, git, …)
  for (const name of Object.keys(SKILL_MAP)) {
    const obj = app.findObjectByName(name);
    if (obj) obj.visible = true;
  }

  // Staggered bounce-in for generic keycaps
  for (let i = 0; i < keycaps.length; i++) {
    const keycap = keycaps[i];
    keycap.visible = true;
    gsap.fromTo(
      keycap.position,
      { y: 120 },
      { y: keycap.position.y || 0, duration: 0.55, delay: i * 0.04, ease: "bounce.out" },
    );
  }

  // Also ensure desktop keycaps bounce
  for (let i = 0; i < desktop.length; i++) {
    const keycap = desktop[i];
    keycap.visible = true;
    gsap.fromTo(
      keycap.position,
      { y: (keycap.position?.y || 0) + 80 },
      {
        y: keycap.position?.y || 0,
        duration: 0.5,
        delay: 0.2 + i * 0.05,
        ease: "bounce.out",
      },
    );
  }
}

function placeKeyboard(app: Application, isMobile: boolean) {
  const kbd = app.findObjectByName("keyboard");
  if (!kbd) return;

  const scale = isMobile ? 0.35 : 0.3;
  const y = isMobile ? -10 : -25;
  const rotY = isMobile ? Math.PI / 8 : Math.PI / 14;

  kbd.visible = true;
  gsap.fromTo(
    kbd.scale,
    { x: 0.01, y: 0.01, z: 0.01 },
    { x: scale, y: scale, z: scale, duration: 1.4, ease: "elastic.out(1, 0.6)" },
  );
  gsap.set(kbd.position, { x: 0, y, z: 0 });
  gsap.set(kbd.rotation, { x: 0, y: rotY, z: 0 });

  // Idle float
  gsap.to(kbd.position, {
    y: y + 10,
    duration: 2.6,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
  });
  gsap.to(kbd.rotation, {
    y: rotY + 0.05,
    duration: 3.4,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
  });
}

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [active, setActive] = useState<{
    label: string;
    desc: string;
    color: string;
  } | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const appRef = useRef<Application | null>(null);
  const revealedRef = useRef(false);

  const onLoad = useCallback(async (app: Application) => {
    appRef.current = app;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    try {
      const renderer = (
        app as unknown as {
          _renderer?: { setPixelRatio?: (n: number) => void };
        }
      )._renderer;
      renderer?.setPixelRatio?.(Math.min(window.devicePixelRatio || 1, 1.75));
    } catch {
      /* ignore */
    }

    // Hide platform-only flash: ensure keyboard exists
    const kbd = app.findObjectByName("keyboard");
    if (kbd) kbd.visible = true;

    placeKeyboard(app, isMobile);
    await sleep(200);
    await revealAllKeys(app, isMobile);
    revealedRef.current = true;
    setLoaded(true);

    app.addEventListener("mouseHover", (e: SplineEvent) => {
      const name = e.target?.name;
      if (!name || name === "body" || name === "platform") {
        setActive(null);
        return;
      }
      // Direct skill key or parent keycap name
      const skill =
        SKILL_MAP[name] ||
        SKILL_MAP[name.replace(/-desktop|-mobile|-keycap/gi, "")];
      if (skill) setActive(skill);
    });

    app.addEventListener("keyDown", (e: SplineEvent) => {
      const name = e.target?.name;
      if (!name) return;
      const skill = SKILL_MAP[name];
      if (skill) setActive(skill);
    });
  }, []);

  // Re-reveal when section enters viewport (in case keys were culled)
  useEffect(() => {
    if (!inView || !appRef.current || !revealedRef.current) return;
    const isMobile = window.innerWidth < 768;
    revealAllKeys(appRef.current, isMobile);
  }, [inView]);

  useEffect(() => {
    const app = appRef.current;
    if (!app || !sectionRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        try {
          if (entry.isIntersecting) app.play();
          else app.stop();
        } catch {
          /* ignore */
        }
      },
      { threshold: 0.08 },
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [loaded]);

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      className="relative w-full min-h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 30%, #0a1628 0%, #050505 55%, #000 100%)",
      }}
    >
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="pointer-events-none absolute rounded-full bg-white"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: 0.35,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.15, 0.5, 0.15] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-[280px] w-[280px] rounded-full bg-sky-500/10 blur-[80px]" />

      <div className="relative z-20 flex flex-col items-center pt-16 md:pt-20 px-4 text-center pointer-events-none">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-bold tracking-tight text-white md:text-6xl uppercase"
        >
          Tech Stack
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 text-sm text-white/50 md:text-base"
        >
          The tools I&apos;m learning and building with.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-primary/70"
        >
          Hint: Hover or Press a Key
        </motion.p>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-[20%] z-30 -translate-x-1/2 text-center">
        {active && (
          <motion.div
            key={active.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-white/15 bg-black/60 px-5 py-3 backdrop-blur-md"
          >
            <p
              className="text-lg font-semibold md:text-xl"
              style={{
                color: active.color === "#ffffff" ? "#fff" : active.color,
              }}
            >
              {active.label}
            </p>
            <p className="mt-1 text-xs text-white/60 md:text-sm">{active.desc}</p>
          </motion.div>
        )}
      </div>

      {/* Keyboard canvas — tall enough for full model */}
      <div className="relative z-10 mx-auto h-[min(62vh,620px)] w-full max-w-6xl">
        {!loaded && !error && (
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-white/40">
            Unable to load 3D keyboard — run npm install
          </div>
        )}
        <Suspense fallback={null}>
          <Spline
            scene="/assets/skills-keyboard.spline"
            onLoad={onLoad}
            onError={() => setError(true)}
            style={{ width: "100%", height: "100%" }}
            className="h-full w-full"
          />
        </Suspense>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto grid max-w-4xl grid-cols-2 gap-3 px-4 pb-16 pt-2 md:grid-cols-4 md:gap-4"
      >
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center backdrop-blur-md transition hover:border-primary/40 hover:shadow-[0_0_24px_rgba(225,29,42,0.2)]"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">
              {s.label}
            </p>
            <p className="mt-1.5 text-base font-semibold text-white md:text-lg">
              {s.value}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
