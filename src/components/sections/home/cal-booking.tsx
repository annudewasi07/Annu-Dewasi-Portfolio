"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import PhraseAnimation from "@/components/common/phrase-reveal";
import { supabase } from "@/lib/supabase";

const CalBooking = () => {
  const containerRef = useRef(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, {
    once: true,
    margin: "0px 0px -80px 0px",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const { error } = await supabase.from("contacts").insert(form);
      if (error) throw error;

      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-primary/60 focus:shadow-[0_0_0_3px_rgba(225,29,42,0.15)]";

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen overflow-hidden"
    >
      {/* Full-screen portrait background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/portrait.png"
          alt=""
          className="h-full w-full object-cover object-center"
          style={{ filter: "brightness(0.45) saturate(0.9)" }}
        />
        {/* Left → right black gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/30" />
        {/* Red ambient edge glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(225,29,42,0.12)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
      </div>

      {/* Centered content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-24">
        <div ref={headerRef} className="mb-10 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mb-4 w-fit rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-primary"
          >
            Contact
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
              <PhraseAnimation phrase="LET'S  CONNECT." />
              <span className="block">
                <PhraseAnimation
                  phrase="Build  Something  Meaningful."
                  className="text-primary"
                />
              </span>
            </h3>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-xl text-base text-white/65 md:text-lg"
          >
            I&apos;m always open to internships, hackathons, freelance work, and
            meaningful collaborations. Let&apos;s create something impactful
            together.
          </motion.p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          className="w-full max-w-md space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md md:p-8"
        >
          <div>
            <label className="mb-1.5 block text-[11px] font-mono uppercase tracking-wider text-white/50">
              Full Name
            </label>
            <input
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-mono uppercase tracking-wider text-white/50">
              Email
            </label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@email.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-mono uppercase tracking-wider text-white/50">
              Subject
            </label>
            <input
              name="subject"
              required
              value={form.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-mono uppercase tracking-wider text-white/50">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about the opportunity..."
              className={`${inputClass} resize-none`}
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 w-full rounded-xl bg-gradient-to-r from-primary to-red-700 px-6 py-3.5 font-mono text-sm font-semibold tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(225,29,42,0.45)] disabled:opacity-60"
          >
            {status === "sending"
              ? "Sending..."
              : status === "sent"
                ? "Message Sent ✓"
                : status === "error"
                  ? "Try Again"
                  : "Send Message"}
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14 text-center"
        >
          <p className="mb-2 text-base italic text-white/75 md:text-lg">
            Still learning. Still building. The best projects are yet to come.
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">
            Annu Dewasi · Computer Science Student · AI & Full Stack Developer
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default CalBooking;
