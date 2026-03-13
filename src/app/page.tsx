"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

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
        setMessage("You're on the list! We'll be in touch soon.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  const orbitDelayClasses = [
    "orbit-delay-0",
    "orbit-delay-1",
    "orbit-delay-2",
    "orbit-delay-3",
    "orbit-delay-4",
  ];

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-10" />

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full opacity-20 orbit ${orbitDelayClasses[i]}`}
            style={{
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              left: `${10 + i * 20}%`,
              top: `${10 + i * 15}%`,
              background:
                i % 2 === 0
                  ? "linear-gradient(135deg, #F25929 0%, #2E2166 100%)"
                  : "linear-gradient(135deg, #FFBF00 0%, #F25929 100%)",
              filter: "blur(40px)",
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--background)]" />

      <main className="relative z-10 flex-1 flex items-center justify-center w-full px-5 py-12 md:py-20">
        <div className="w-full max-w-lg flex flex-col items-center text-center">
          <div className="mb-8 animate-float">
            <div className="inline-flex items-center justify-center w-20 h-20 md:w-28 md:h-28 rounded-[28px] md:rounded-[32px] gradient-bg shadow-2xl">
              <svg
                className="w-10 h-10 md:w-14 md:h-14 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-5xl md:text-8xl font-bold mb-4 tracking-tight">
            <span className="gradient-text">Vibein</span>
          </h1>

          <p className="text-lg md:text-xl font-bold italic text-[var(--secondary)] mb-3 px-2">
            Vibe, Chat and Collab
          </p>

          <p className="text-base md:text-lg text-[var(--text-secondary)] mb-8 font-medium px-4">
            The #1 networking and dating app for Indian musicians
          </p>

          <div className="glass rounded-[16px] mt-4 px-6 py-8 md:p-10 w-2/3 max-w-md">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-[var(--primary)] bg-[var(--primary)]/10 mb-3">
                Early Access
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                disabled={status === "loading" || status === "success"}
                className="w-full px-5 py-4 rounded-2xl bg-white/90 border border-gray-200/60 text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:ring focus:ring-[var(--primary)]/30 focus:border-transparent transition-all disabled:opacity-50 text-base"
              />

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="w-full px-8 py-4 rounded-2xl gradient-bg text-white font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.99] transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                {status === "loading" ? (
                  <span className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Joining...
                  </span>
                ) : status === "success" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    You&apos;re on the list!
                  </span>
                ) : (
                  "Get Early Access"
                )}
              </button>
            </form>

            {status === "success" && (
              <p className="mt-4 text-sm text-green-700 font-medium text-center bg-green-50 rounded-xl px-4 py-3">
                {message}
              </p>
            )}

            {status === "error" && (
              <p className="mt-4 text-sm text-red-600 font-medium text-center bg-red-50 rounded-xl px-4 py-3">
                {message}
              </p>
            )}
          </div>

          <p className="mt-8 text-sm text-[var(--text-secondary)]">
            Join 100+ musicians already on the waitlist.
          </p>
        </div>
      </main>

      <footer className="relative z-10 py-6 text-center border-t border-[var(--text-secondary)]/10">
        <p className="text-xs text-[var(--text-secondary)]">
          © {new Date().getFullYear()} Vibein. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
