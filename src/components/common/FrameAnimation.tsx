"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

const FRAME_COUNT = 240;
const FPS = 24;
const FRAME_DURATION = 1000 / FPS; // ~41.67ms

// Generate sequential frame paths
const FRAME_PATHS = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/frames/ezgif-frame-${String(i + 1).padStart(3, "0")}.webp`
);

interface FrameAnimationProps {
  className?: string;
  alt?: string;
}

/**
 * High-performance frame-by-frame animation.
 * Preloads all frames, plays at 24 FPS, loops infinitely, no flicker.
 * Uses a single <img> + requestAnimationFrame for smooth playback.
 */
const FrameAnimation: React.FC<FrameAnimationProps> = ({
  className = "",
  alt = "Animated avatar",
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [isReady, setIsReady] = useState(false);
  const frameIndexRef = useRef(0);
  const lastTimeRef = useRef(0);
  const rafRef = useRef<number>(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Preload all frames
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    FRAME_PATHS.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.decoding = "async";
      img.onload = () => {
        loaded += 1;
        if (loaded === FRAME_COUNT) {
          imagesRef.current = images;
          setIsReady(true);
        }
      };
      img.onerror = () => {
        // Still count so we don't hang forever
        loaded += 1;
        if (loaded === FRAME_COUNT) {
          imagesRef.current = images;
          setIsReady(true);
        }
      };
      images[index] = img;
    });

    return () => {
      // Allow GC
      imagesRef.current = [];
    };
  }, []);

  // Animation loop
  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;

    const elapsed = timestamp - lastTimeRef.current;

    if (elapsed >= FRAME_DURATION) {
      // Advance by the number of frames that should have played (handles lag)
      const framesToAdvance = Math.floor(elapsed / FRAME_DURATION);
      frameIndexRef.current =
        (frameIndexRef.current + framesToAdvance) % FRAME_COUNT;
      lastTimeRef.current = timestamp - (elapsed % FRAME_DURATION);

      const img = imgRef.current;
      const frames = imagesRef.current;
      if (img && frames[frameIndexRef.current]?.complete) {
        img.src = frames[frameIndexRef.current].src;
      }
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    // Seed first frame
    if (imgRef.current && imagesRef.current[0]) {
      imgRef.current.src = imagesRef.current[0].src;
    }

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isReady, animate]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={FRAME_PATHS[0]}
      alt={alt}
      className={className}
      draggable={false}
      style={{
        opacity: isReady ? 1 : 0,
        transition: "opacity 0.4s ease",
        willChange: "contents",
      }}
    />
  );
};

export default FrameAnimation;
