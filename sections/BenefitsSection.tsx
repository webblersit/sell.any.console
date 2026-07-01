"use client";

import { motion } from "framer-motion";
import { Zap, Truck, TrendingUp, ShieldCheck, Receipt, PackageCheck } from "lucide-react";
import type { LucideProps } from "lucide-react";
import { BENEFITS } from "@/constants/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.FC<LucideProps>> = {
  zap: Zap,
  truck: Truck,
  "trending-up": TrendingUp,
  "shield-check": ShieldCheck,
  receipt: Receipt,
  "package-check": PackageCheck,
};

const ACCENT_CLASSES = [
  { icon: "text-cyan", bg: "bg-cyan/10", border: "border-cyan/20", glow: "group-hover:border-cyan/50 group-hover:shadow-glow-cyan" },
  { icon: "text-electric", bg: "bg-electric/10", border: "border-electric/20", glow: "group-hover:border-electric/50 group-hover:shadow-glow" },
  { icon: "text-violet", bg: "bg-violet/10", border: "border-violet/20", glow: "group-hover:border-violet/50 group-hover:shadow-glow-violet" },
  { icon: "text-cyan", bg: "bg-cyan/10", border: "border-cyan/20", glow: "group-hover:border-cyan/50 group-hover:shadow-glow-cyan" },
  { icon: "text-electric", bg: "bg-electric/10", border: "border-electric/20", glow: "group-hover:border-electric/50 group-hover:shadow-glow" },
  { icon: "text-violet", bg: "bg-violet/10", border: "border-violet/20", glow: "group-hover:border-violet/50 group-hover:shadow-glow-violet" },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="relative overflow-hidden bg-surface py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-16 flex flex-col items-center gap-4 text-center">
          <SectionTag index="04">Why Choose Us</SectionTag>
          <h2 className="font-display text-clamp-lg font-bold tracking-tighter text-ink">
            No hassle.
            <br />
            <span className="text-fog">No risk. No wait.</span>
          </h2>
        </Reveal>

        <RevealGroup
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.08}
        >
          {BENEFITS.map((benefit, i) => {
            const accent = ACCENT_CLASSES[i % ACCENT_CLASSES.length]!;
            const Icon = ICON_MAP[benefit.icon] ?? Zap;
            return (
              <RevealItem key={benefit.id}>
                <div
                  data-cursor="hover"
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border bg-card p-7 transition-all duration-500",
                    accent.border,
                    accent.glow
                  )}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    )}
                    style={{
                      background: `radial-gradient(ellipse at top left, rgba(${i % 3 === 0 ? "0,224,255" : i % 3 === 1 ? "79,123,255" : "110,46,255"},0.08), transparent 65%)`,
                    }}
                  />

                  <motion.div
                    whileHover={{ scale: 1.08, rotate: -3 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className={cn(
                      "mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl",
                      accent.bg, accent.icon
                    )}
                  >
                    <Icon className="size-5" />
                  </motion.div>

                  <h3 className="mb-2 font-display text-xl font-bold tracking-tight text-ink">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-fog">{benefit.description}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
