"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Clock, Banknote } from "lucide-react";
import { PROCESS_STEPS, SITE } from "@/constants/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

const ICONS = [
  <MessageCircle key="msg" className="size-6" />,
  <Clock key="clk" className="size-6" />,
  <Banknote key="bnk" className="size-6" />,
];

const COLORS = [
  { border: "border-electric/40", bg: "bg-electric/10", text: "text-electric", glow: "shadow-glow" },
  { border: "border-violet/40", bg: "bg-violet/10", text: "text-violet", glow: "shadow-glow-violet" },
  { border: "border-cyan/40", bg: "bg-cyan/10", text: "text-cyan", glow: "shadow-glow-cyan" },
];

export function HowItWorksSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.4"] });
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how-it-works" ref={ref} className="relative overflow-hidden bg-surface py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-20 flex flex-col items-center gap-4 text-center">
          <SectionTag index="02">How It Works</SectionTag>
          <h2 className="font-display text-clamp-lg font-bold tracking-tighter text-ink">
            Three steps.
            <br />
            <span className="text-fog">Five minutes.</span>
          </h2>
        </Reveal>

        <div className="relative">
          {/* Animated vertical line (desktop) */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 overflow-hidden bg-white/[0.06] lg:block">
            <motion.div
              style={{ height: lineH }}
              className="w-full bg-gradient-to-b from-electric via-violet to-cyan"
            />
          </div>

          <RevealGroup className="flex flex-col gap-12 lg:gap-0" stagger={0.15}>
            {PROCESS_STEPS.map((step, i) => {
              const col = COLORS[i]!;
              const isRight = i % 2 === 1;
              return (
                <RevealItem key={step.id}>
                  <div
                    className={`flex items-center gap-10 lg:items-center ${
                      isRight ? "lg:flex-row-reverse" : "lg:flex-row"
                    }`}
                  >
                    {/* Content card */}
                    <div className={`flex-1 ${isRight ? "lg:text-right" : "lg:text-left"}`}>
                      <div
                        className={`group relative rounded-2xl border ${col.border} bg-card p-8 transition-all duration-500 hover:${col.glow}`}
                      >
                        <span className="absolute -inset-px rounded-2xl opacity-0 ring-1 ring-inset ring-white/10 transition-opacity group-hover:opacity-100" />
                        <div
                          className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border ${col.border} ${col.bg} ${col.text}`}
                        >
                          {ICONS[i]}
                        </div>
                        <p className="mb-1 font-mono text-xs uppercase tracking-widest text-smoke">
                          Step {step.index}
                        </p>
                        <h3 className="mb-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                          {step.title}
                        </h3>
                        <p className="text-base leading-relaxed text-fog">{step.description}</p>
                      </div>
                    </div>

                    {/* Centre node */}
                    <div className="relative hidden flex-shrink-0 flex-col items-center lg:flex">
                      <div
                        className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 ${col.border} bg-void font-display text-xl font-bold tracking-tight ${col.text}`}
                      >
                        {step.index}
                        <div className={`absolute inset-0 rounded-full ${col.bg} blur-lg`} />
                      </div>
                    </div>

                    {/* Spacer */}
                    <div className="flex-1" />
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>

        {/* Bottom CTA */}
        <Reveal delay={0.2} className="mt-20 flex justify-center">
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-electric to-violet px-10 py-4 font-medium text-ink shadow-glow transition-shadow hover:shadow-glow-violet"
          >
            <MessageCircle className="size-5" />
            Start Now — WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
