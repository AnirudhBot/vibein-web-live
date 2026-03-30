"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";
import Image from "next/image";
import heroVisual from "@/assets/hero-visual.jpg";

const Index = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        toast.success("You're on the list! We'll be in touch soon.");
        setEmail("");
      } else {
        setStatus("error");
        toast.error(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroVisual}
            alt="Vibein hero visual"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full glow-orange opacity-50 blur-3xl" />

        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex items-center justify-between px-6 md:px-12 pt-8"
        >
          <span className="text-2xl font-display font-bold text-gradient">V</span>
          <a
            href="#early-access"
            className="px-5 py-2.5 rounded-full border border-border text-sm font-medium text-foreground hover:bg-primary/10 transition-colors"
          >
            Get Early Access
          </a>
        </motion.nav>

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-primary mb-6"
          >
            Networking & Dating for Musicians
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="hero-title text-center text-gradient select-none"
          >
            VIBEIN
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-6 text-lg md:text-xl italic text-muted-foreground font-light text-center"
          >
            Vibe, Chat and Collab
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="relative z-10 flex flex-col md:flex-row items-center justify-between px-6 md:px-12 pb-8 gap-4 text-xs md:text-sm tracking-[0.15em] uppercase text-muted-foreground font-medium"
        >
          <span>Based in India</span>
          <span>The #1 App for Indian Musicians</span>
          <span>100+ on Waitlist</span>
        </motion.div>
      </section>

      {/* ── EARLY ACCESS ── */}
      <section id="early-access" className="relative py-32 px-6 md:px-12">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full" style={{ background: "var(--gradient-glow)" }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-2xl mx-auto text-center"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-medium">Early Access</p>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Join the <span className="text-gradient">Waitlist</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Be among the first musicians to experience Vibein. Get early access and shape the future of music networking in India.
          </p>

          {status !== "success" ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                disabled={status === "loading"}
                className="flex-1 px-5 py-3.5 rounded-full bg-muted border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-8 py-3.5 rounded-full font-semibold text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity tracking-wide disabled:opacity-50"
              >
                {status === "loading" ? "Joining..." : "Get Access"}
              </button>
            </form>
          ) : (
            <div className="p-6 rounded-xl bg-primary/10 border border-primary/30 max-w-md mx-auto">
              <p className="text-foreground font-medium">You're on the list! We'll be in touch soon.</p>
            </div>
          )}

          <p className="mt-6 text-sm text-muted-foreground">
            Join 100+ musicians already on the waitlist.
          </p>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <span className="font-display font-bold text-lg text-gradient">Vibein</span>
        <span>© 2026 Vibein. All rights reserved.</span>
        <a href="https://vibein.co.in/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
          vibein.co.in
        </a>
      </footer>
    </div>
  );
};

export default Index;
