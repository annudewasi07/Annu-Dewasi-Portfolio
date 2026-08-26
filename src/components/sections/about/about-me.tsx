"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

const AboutMe = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yVideo = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const scaleVideo = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.volume = 1;
    v.defaultMuted = true;
    const tryPlay = () => {
      const p = v.play();
      if (p) p.catch(() => {
        // retry once after a tick (browser policy)
        setTimeout(() => v.play().catch(() => {}), 50);
      });
    };
    tryPlay();
    v.addEventListener("loadeddata", tryPlay, { once: true });
    v.addEventListener("canplay", tryPlay, { once: true });
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    v.volume = 1;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      v.play().catch(() => {});
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative h-dvh md:h-screen w-full overflow-hidden"
    >
      <motion.div
        style={{ y: yVideo, scale: scaleVideo }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(225,29,42,0.22)_0%,transparent_65%)]" />

        <video
          ref={videoRef}
          src="/videos/hero-constellation.mp4"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-100"
          autoPlay
          loop
          muted={muted}
          playsInline
          preload="auto"
          onLoadedData={() => {
            setReady(true);
            videoRef.current?.play().catch(() => {});
          }}
          onCanPlay={() => {
            setReady(true);
            videoRef.current?.play().catch(() => {});
          }}
        />
      </motion.div>

      <div className="absolute inset-0 z-[2] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <div className="absolute inset-0 z-[3] pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-black/30" />

      {/* Glass speaker toggle */}
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        onClick={toggleSound}
        aria-label={muted ? "Unmute video" : "Mute video"}
        className="absolute top-24 right-6 md:top-28 md:right-10 z-40 group"
      >
        <div
          className={`
            flex items-center justify-center w-11 h-11 rounded-full
            backdrop-blur-md border border-white/15
            bg-white/5 hover:bg-white/10
            transition-all duration-300
            ${!muted ? "shadow-[0_0_20px_rgba(225,29,42,0.5)] border-primary/50" : ""}
          `}
        >
          {muted ? (
            <VolumeX className="w-4 h-4 text-white/80 group-hover:text-white" />
          ) : (
            <Volume2 className="w-4 h-4 text-primary" />
          )}
        </div>
      </motion.button>

      {/* Scroll indicator only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-9 bg-gradient-to-b from-white/50 to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default AboutMe;
