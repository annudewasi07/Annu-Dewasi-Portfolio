"use client";

import { motion } from "framer-motion";
import { Eye, Heart, MessageCircle, Repeat2, Github, Linkedin, Download } from "lucide-react";
import type { showReelI } from "@/data/show-reel";
import { CARD_VARIANTS } from "./constants";
import { padIndex } from "./utils";
import { ScrambleText } from "./scramble-text";
import { StatChip } from "./stat-chip";
import Link from "next/link";

interface ReelCardProps {
  item: showReelI;
  index: number;
  total: number;
  direction: number;
  onOpen: () => void;
}

export function ReelCard({
  item,
  index,
  total,
  direction,
  onOpen,
}: ReelCardProps) {
  const hasTags = item.tags && item.tags.length > 0;
  const isFeatured = Boolean(item.subtitle || item.description);
  const isClosing = Boolean(item.isClosing);

  // ── Closing slide ──
  if (isClosing) {
    return (
      <motion.div
        key={item.title}
        custom={direction}
        variants={CARD_VARIANTS}
        initial="enter"
        animate="active"
        exit="exit"
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-8 text-center"
      >
        {/* Ghost index */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.06 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="pointer-events-none absolute bottom-0 right-6 select-none font-mono font-black leading-none text-white"
          style={{ fontSize: "clamp(160px, 26vw, 340px)", lineHeight: 0.85 }}
        >
          {padIndex(index)}
        </motion.span>

        {/* Progress top-right */}
        <div className="absolute inset-x-0 top-0 flex justify-end px-8 pt-7 md:px-14">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <span className="mr-2 font-mono text-[10px] tracking-widest text-white/40">
              {padIndex(index)} / {padIndex(total - 1)}
            </span>
            {Array.from({ length: total }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scaleX: i === index ? 1 : 0.5,
                  opacity: i === index ? 1 : 0.2,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="h-[2px] w-8 origin-left rounded-full bg-white"
              />
            ))}
          </motion.div>
        </div>

        {item.subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4 text-primary"
          >
            {item.subtitle}
          </motion.p>
        )}

        <h3
          className="font-mono font-black uppercase leading-tight tracking-wider text-white mb-6"
          style={{
            fontSize: "clamp(1.75rem, 5vw, 3.5rem)",
            textShadow: "0 4px 40px rgba(0,0,0,0.95)",
          }}
        >
          <ScrambleText text={item.title} trigger className="whitespace-nowrap" />
        </h3>

        {item.quote && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="max-w-xl text-lg md:text-xl text-white/80 italic font-light mb-4"
          >
            “{item.quote}”
          </motion.p>
        )}

        {item.supportingText && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="max-w-lg text-sm text-white/50 leading-relaxed mb-10"
          >
            {item.supportingText}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="https://github.com/annudewasi07"
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(225,29,42,0.35)]"
          >
            <Github className="h-3.5 w-3.5 group-hover/btn:text-primary transition-colors" />
            GitHub
          </Link>
          <Link
            href="https://linkedin.com/in/annudewasi"
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(225,29,42,0.35)]"
          >
            <Linkedin className="h-3.5 w-3.5 group-hover/btn:text-primary transition-colors" />
            LinkedIn
          </Link>
          <a
            href="/resume.pdf"
            download
            className="group/btn inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(225,29,42,0.35)]"
          >
            <Download className="h-3.5 w-3.5 group-hover/btn:text-primary transition-colors" />
            Download Resume
          </a>
        </motion.div>
      </motion.div>
    );
  }

  // ── Standard project slide ──
  return (
    <motion.div
      key={item.title}
      custom={direction}
      variants={CARD_VARIANTS}
      initial="enter"
      animate="active"
      exit="exit"
      className="absolute inset-0 z-10 cursor-none"
      onClick={onOpen}
    >
      <motion.span
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 0.06, x: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="pointer-events-none absolute bottom-0 right-6 select-none font-mono font-black leading-none text-white"
        style={{ fontSize: "clamp(160px, 26vw, 340px)", lineHeight: 0.85 }}
      >
        {padIndex(index)}
      </motion.span>

      <div className="absolute inset-x-0 top-0 flex items-start justify-between px-8 pt-7 md:px-14">
        <div>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-mono text-[10px] font-semibold tracking-[0.4em] text-white/35 uppercase"
          >
            {isFeatured ? "Featured Project" : "Selected Work"}
          </motion.p>
          {item.subtitle && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="mt-1 font-mono text-xs tracking-[0.25em] text-primary uppercase"
            >
              {item.subtitle}
            </motion.p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 pt-1"
        >
          <span className="mr-2 font-mono text-[10px] tracking-widest text-white/40">
            {padIndex(index)} / {padIndex(total - 1)}
          </span>
          {Array.from({ length: total }).map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scaleX: i === index ? 1 : 0.5,
                opacity: i === index ? 1 : 0.2,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="h-[2px] w-8 origin-left rounded-full bg-white"
            />
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-8 pb-10 md:px-14">
        <div className="flex max-w-2xl flex-col gap-4">
          <h3
            className="font-mono font-black uppercase leading-tight tracking-wider text-white"
            style={{
              fontSize: "clamp(2rem, 5vw, 4rem)",
              textShadow: "0 4px 40px rgba(0,0,0,0.95)",
            }}
          >
            <ScrambleText text={item.title} trigger className="whitespace-nowrap" />
          </h3>

          {item.description && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="max-w-lg text-sm leading-relaxed text-white/65 md:text-[15px]"
            >
              {item.description}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap items-center gap-2"
          >
            {hasTags
              ? item.tags!.map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.07 }}
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-white/80 backdrop-blur-md"
                  >
                    {tag}
                  </motion.span>
                ))
              : (
                <>
                  <StatChip icon={Eye} value={item.stats.views} label="views" trigger />
                  <StatChip icon={Heart} value={item.stats.likes} label="likes" trigger />
                  <StatChip icon={MessageCircle} value={item.stats.comments} label="comments" trigger />
                  <StatChip icon={Repeat2} value={item.stats.repost} label="reposts" trigger />
                </>
              )}
          </motion.div>

          {item.githubUrl && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="pt-1"
              onClick={(e) => e.stopPropagation()}
            >
              <Link
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(225,29,42,0.35)]"
              >
                <Github className="h-3.5 w-3.5 transition-colors group-hover/btn:text-primary" />
                View Repository
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
