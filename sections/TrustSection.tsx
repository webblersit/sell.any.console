"use client";

import { TRUST_STATS } from "@/constants/site";
import { Counter } from "@/components/ui/Counter";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function TrustSection() {
  return (
    <section id="trust" className="relative overflow-hidden bg-void py-28 sm:py-36">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-grad-radial-glow opacity-40" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-16 flex flex-col items-center gap-4 text-center">
          <SectionTag>Trusted in the UAE</SectionTag>
          <h2 className="font-display text-clamp-lg font-bold tracking-tighter text-ink">
            Numbers that speak.
          </h2>
          <p className="max-w-md text-base text-fog">
            Built on real transactions, real pickups, and real cash paid to UAE gamers.
          </p>
        </Reveal>

        <RevealGroup className="grid gap-px sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {TRUST_STATS.map((stat) => (
            <RevealItem key={stat.id} className="h-full">
              <div className="group relative flex h-full min-h-[210px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.07] bg-card p-8 text-center transition-all duration-500 hover:border-electric/30 hover:bg-card/80">
                {/* Corner glint on hover */}
                <span className="absolute right-4 top-4 h-1 w-1 rounded-full bg-cyan opacity-0 transition-opacity group-hover:opacity-100" />

                {stat.id === "pickup" ? (
                  <span className="whitespace-nowrap font-display text-4xl font-bold tracking-tighter text-ink sm:text-5xl">
                    Same Day
                  </span>
                ) : (
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    className="font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl"
                  />
                )}

                <span className="font-mono text-xs uppercase tracking-widest text-fog">
                  {stat.label}
                </span>

                <div className="h-px w-12 bg-gradient-to-r from-electric to-violet opacity-60" />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
