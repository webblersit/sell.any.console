"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/constants/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <div
      data-cursor="hover"
      className="group relative w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-card p-7 transition-all duration-500 hover:border-electric/30 hover:shadow-glow sm:w-[340px]"
    >
      {/* Glass sheen on hover */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(79,123,255,0.10),transparent_60%)]" />
      </div>

      <Quote className="mb-4 size-5 text-electric/50" />

      <p className="mb-6 text-sm leading-relaxed text-fog">&quot;{t.quote}&quot;</p>

      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-ink">{t.name}</p>
          <p className="text-xs text-smoke">{t.location} · {t.console}</p>
        </div>
        <div className="flex gap-0.5">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} className="size-3.5 fill-cyan text-cyan" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-surface py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto mb-14 max-w-6xl px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <SectionTag index="06">What Sellers Say</SectionTag>
          <h2 className="font-display text-clamp-lg font-bold tracking-tighter text-ink">
            Real people.
            <br />
            <span className="text-fog">Real cash.</span>
          </h2>
        </Reveal>
      </div>

      {/* Row 1 */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
        <Marquee className="gap-5 py-2">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </Marquee>
      </div>

      {/* Row 2 reversed */}
      <div className="relative mt-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
        <Marquee reverse className="gap-5 py-2">
          {[...TESTIMONIALS].reverse().map((t) => (
            <TestimonialCard key={`r-${t.id}`} t={t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
