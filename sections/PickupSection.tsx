"use client";

import { motion } from "framer-motion";
import { MapPin, Truck, CheckCircle2 } from "lucide-react";
import { CITIES, SITE } from "@/constants/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal } from "@/components/ui/Reveal";

export function PickupSection() {
  return (
    <section id="pickup" className="relative overflow-hidden bg-void py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/8 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* Left copy */}
          <div>
            <Reveal className="mb-4">
              <SectionTag index="05">Free Home Pickup</SectionTag>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mb-6 font-display text-clamp-lg font-bold tracking-tighter text-ink">
                We come
                <br />
                to you.
                <br />
                <span className="text-cyan">Everywhere.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mb-8 max-w-md text-base leading-relaxed text-fog">
                Schedule a pickup from anywhere in the UAE — Dubai, Abu Dhabi, Sharjah, RAK, Fujairah
                — at a time that suits you. Our driver arrives, collects your console, and you&apos;re
                paid on the spot.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mb-8 flex flex-col gap-3">
              {[
                "Same-day pickup in most emirates",
                "Zero cost — pickup is completely free",
                "Cash or instant transfer at your door",
                "Track your driver via WhatsApp",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-fog">
                  <CheckCircle2 className="size-4 shrink-0 text-cyan" />
                  {item}
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.2}>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-cyan/5 px-7 py-3.5 text-sm font-medium text-cyan transition-all hover:bg-cyan/10"
              >
                <Truck className="size-4" />
                Schedule Pickup
              </a>
            </Reveal>
          </div>

          {/* Right – UAE map */}
          <Reveal delay={0.1} className="relative">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.07] bg-card p-6">
              {/* Map grid lines */}
              <svg
                viewBox="0 0 100 75"
                className="absolute inset-0 h-full w-full opacity-30"
                preserveAspectRatio="xMidYMid meet"
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <line
                    key={`h${i}`}
                    x1="0"
                    y1={i * 10 + 5}
                    x2="100"
                    y2={i * 10 + 5}
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="0.5"
                  />
                ))}
                {Array.from({ length: 11 }).map((_, i) => (
                  <line
                    key={`v${i}`}
                    x1={i * 10}
                    y1="0"
                    x2={i * 10}
                    y2="75"
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="0.5"
                  />
                ))}
              </svg>

              {/* UAE outline — simplified polygon */}
              <svg
                viewBox="0 0 100 75"
                className="absolute inset-0 h-full w-full"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient id="uaeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F7BFF" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#6E2EFF" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {/* Simplified UAE silhouette */}
                <polygon
                  points="14,65 14,55 18,52 22,48 26,46 30,44 34,42 40,40 46,38 52,40 56,50 60,44 64,36 66,28 68,22 70,14 72,10 74,10 76,18 78,40 80,50 78,62 70,68 50,72 30,72"
                  fill="url(#uaeGrad)"
                  stroke="rgba(79,123,255,0.35)"
                  strokeWidth="0.6"
                />
                {/* Animated route lines between cities */}
                {CITIES.map((city, i) => {
                  if (i === 0) return null;
                  const from = CITIES[0]!;
                  return (
                    <motion.line
                      key={city.id}
                      x1={from.x}
                      y1={from.y}
                      x2={city.x}
                      y2={city.y}
                      stroke="rgba(0,224,255,0.25)"
                      strokeWidth="0.6"
                      strokeDasharray="2 2"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.15, duration: 1, ease: "easeOut" }}
                    />
                  );
                })}
              </svg>

              {/* City dots */}
              <div className="absolute inset-0">
                {CITIES.map((city, i) => (
                  <motion.div
                    key={city.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.12, type: "spring", stiffness: 300 }}
                    className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
                    style={{ left: `${city.x}%`, top: `${city.y}%` }}
                  >
                    <div className="relative flex">
                      {city.id === "dubai" ? (
                        <>
                          <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-cyan opacity-60" />
                          <MapPin className="size-4 text-cyan" />
                        </>
                      ) : (
                        <div className="h-2 w-2 rounded-full bg-electric/70 ring-1 ring-electric/30" />
                      )}
                    </div>
                    <span className="whitespace-nowrap rounded bg-void/80 px-1.5 py-0.5 font-mono text-[8px] text-fog backdrop-blur-sm">
                      {city.name}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Animated truck */}
              <motion.div
                className="absolute flex items-center gap-1 rounded-full border border-cyan/30 bg-void/80 px-2 py-1 backdrop-blur-sm"
                animate={{ x: [0, 40, 90, 50, 0], y: [0, -20, 10, 30, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                style={{ left: "40%", top: "52%" }}
              >
                <Truck className="size-3 text-cyan" />
                <span className="font-mono text-[8px] text-cyan">En route</span>
              </motion.div>

              {/* Label */}
              <div className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-smoke">
                UAE Coverage Map
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
