"use client";

import dynamic from "next/dynamic";
import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Zap } from "lucide-react";
import { SplitText } from "@/components/ui/SplitText";
import { SITE } from "@/constants/site";
import { getGsap } from "@/lib/gsap";

const Beams = dynamic(
  () => import("@/components/hero-bg"),
  { ssr: false }
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useLayoutEffect(() => {
    const { gsap } = getGsap();
    if (!sectionRef.current || !contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-hero-reveal]", { y: 45, autoAlpha: 0, filter: "blur(12px)" }, {
        y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 1.15,
        stagger: 0.1, delay: 0.35, ease: "power4.out",
      });
      gsap.to(contentRef.current, {
        yPercent: 24, scale: 0.94, autoAlpha: 0,
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to("[data-hero-orbit]", {
        rotate: 180,
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 1.2 },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-void pb-12 pt-28"
    >
      {/* Animated beam background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Beams
          beamWidth={3}
          beamHeight={30}
          beamNumber={20}
          lightColor="#00E0FF"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={30}
        />
      </div>

      {/* Gradient overlays */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-void to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-void to-transparent" />
        {/* Dynamic cursor glow */}
        <motion.div
          className="absolute h-[600px] w-[600px] rounded-full bg-electric/20 blur-[100px]"
          animate={{
            x: `calc(50vw + ${mouse.x * 120}px - 300px)`,
            y: `calc(50vh + ${mouse.y * 80}px - 300px)`,
          }}
          transition={{ type: "spring", damping: 40, stiffness: 120 }}
        />
        <div className="absolute inset-0 bg-grad-radial-glow" />
        <div data-hero-orbit className="absolute -right-[14vw] top-[8vh] h-[42vw] w-[42vw] rounded-full border border-cyan/15">
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-glow-cyan" />
          <span className="absolute inset-[14%] rounded-full border border-white/[0.06]" />
        </div>
      </div>

      {/* Main content */}
      <div ref={contentRef} className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-6 lg:px-12">
        {/* Eyebrow */}
        <div data-hero-reveal className="flex w-fit items-center gap-3 rounded-full border border-cyan/30 bg-cyan/5 px-5 py-2 font-mono text-[10px] tracking-widest text-cyan backdrop-blur-sm sm:text-xs"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
          </span>
          UAE&apos;s #1 CONSOLE BUYER · FREE HOME PICKUP
        </div>

        {/* Headline */}
        <div className="relative max-w-[1100px]">
          <SplitText
            as="h1"
            text="SELL YOUR"
            mode="chars"
            delay={0.15}
            stagger={0.035}
            className="block pr-[0.08em] font-display text-[clamp(4rem,12vw,11.5rem)] font-bold leading-[0.78] tracking-[-0.07em] text-ink"
          />
          <SplitText
            as="h1"
            text="CONSOLE."
            mode="chars"
            delay={0.32}
            stagger={0.035}
            className="block pr-[0.08em] font-display text-[clamp(4rem,12vw,11.5rem)] font-bold leading-[0.88] tracking-[-0.07em] text-cyan [text-shadow:0_0_45px_rgba(0,224,255,0.25)]"
          />
        </div>

        <div className="grid items-end gap-8 border-t border-white/10 pt-7 lg:grid-cols-[1fr_auto]">
          <p data-hero-reveal className="max-w-xl text-lg leading-relaxed text-fog sm:text-xl">
            Your console deserves a better exit. Get a fair quote in minutes,
            <span className="text-ink"> then we collect it anywhere in the UAE.</span>
          </p>

        {/* CTA row */}
        <div data-hero-reveal className="flex flex-col items-start gap-4 sm:flex-row">
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-electric to-violet px-8 py-4 text-base font-medium text-ink shadow-glow transition-shadow hover:shadow-glow-violet"
          >
            <MessageCircle className="size-5" />
            Sell Now
            {/* Shine sweep */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>

          <a
            href="#how-it-works"
            data-cursor="hover"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.02] px-8 py-4 text-base font-medium text-fog backdrop-blur-sm transition-all hover:border-white/30 hover:text-ink"
          >
            <Zap className="size-4 text-cyan" />
            Get Free Quote
          </a>
        </div>
        </div>

        {/* Floating stat pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex flex-wrap gap-3 pt-1"
        >
          {[
            "✦ 1000+ Consoles Bought",
            "⚡ 10-Min Quote",
            "🚗 Free UAE Pickup",
            "💰 Instant Cash",
          ].map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs tracking-wider text-fog backdrop-blur-sm"
            >
              {pill}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-smoke">
          Scroll
        </span>
        <div className="relative h-10 w-px bg-white/10">
          <motion.div
            className="absolute top-0 h-4 w-px bg-cyan"
            animate={{ y: [0, 24, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
