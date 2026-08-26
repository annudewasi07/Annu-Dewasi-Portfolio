"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import AboutMe from "@/components/sections/about/about-me";
import CalBooking from "@/components/sections/home/cal-booking";
import Testimonials from "@/components/sections/home/testimonials";
import { TimelineDemo } from "@/components/sections/home/timeline-demo";
import Preloader from "@/components/common/preloader";
import ShowReel from "@/components/sections/showreel";
import CollabSec from "@/components/sections/home/collab-section";
import AboutScrollSection from "@/components/sections/about/about-scroll-section";
import TechStack from "@/components/sections/home/tech-stack";
import IntroPage from "@/components/sections/home/intro-page";

export default function Home() {
  // The Preloader owns the (60fps) load-progress state internally so those
  // updates never re-render this heavy page tree. It just tells us when it's
  // done, and we drop it.
  const [isLoading, setIsLoading] = useState(true);

  const handleLoaded = () => {
    setIsLoading(false);
    document.body.style.cursor = "default";
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-stretch scroll-smooth">
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={handleLoaded} />}
      </AnimatePresence>

      {/*About Me is Hero Section */}
      <section id="hero" className="w-full scroll-mt-24">
        <AboutMe />
      </section>

      {/* Personal intro — between landing and showreel */}
      <section id="intro" className="w-full">
        <IntroPage />
      </section>

      <ShowReel />

      {/* About Scroll Section */}
      <section id="about" className="w-full max-w-none overflow-hidden">
        <AboutScrollSection />
      </section>

      {/* <div className="w-full scroll-mt-24" id="services">
        <LogoCloud />
      </div> */}

      {/* Services Section */}
      {/* <section id="services" className="w-full scroll-mt-24">
        <ServicesMenu />
      </section> */}

      {/* Timeline & Testimonials */}
      {/* Projects Section */}
      <section id="projects" className="w-full scroll-mt-24">
        {/* <ViralShowcase /> */}
        <TimelineDemo />
      </section>

      {/* Tech Stack — 3D keyboard */}
      <section id="tech-stack" className="w-full">
        <TechStack />
      </section>

      <CollabSec />

      <Testimonials />
      {/* Contact Section */}
      <section id="contact" className="w-full scroll-mt-24">
        <CalBooking />
      </section>
    </div>
  );
}
