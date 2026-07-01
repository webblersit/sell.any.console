"use client";

import { useLayoutEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

type SplitTextProps = { text: string; className?: string; mode?: "words" | "chars"; delay?: number; stagger?: number; as?: "h1" | "h2" | "h3" | "p" | "span" };

export function SplitText({ text, className, mode = "words", delay = 0, stagger = 0.045, as = "span" }: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const pieces = mode === "words" ? text.split(" ") : text.split("");
  const Tag = as;

  useLayoutEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    if (!ref.current) return;
    const root = ref.current;
    const targets = root.querySelectorAll("[data-split-piece]");
    const ctx = gsap.context(() => {
      gsap.set(targets, { yPercent: 115, rotateX: -75, autoAlpha: 0, transformOrigin: "50% 100%" });
      const show = () => gsap.to(targets, { yPercent: 0, rotateX: 0, autoAlpha: 1, duration: 1.05, stagger, delay, ease: "power4.out", overwrite: "auto" });
      const reset = () => gsap.to(targets, { yPercent: 115, rotateX: -60, autoAlpha: 0, duration: 0.35, stagger: { each: 0.012, from: "end" }, ease: "power2.in", overwrite: "auto" });
      ScrollTrigger.create({ trigger: root, start: "top 90%", end: "bottom 10%", onEnter: show, onEnterBack: show, onLeave: reset, onLeaveBack: reset });
    }, root);
    return () => ctx.revert();
  }, [delay, stagger, text]);

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {pieces.map((piece, i) => (
        <span key={i} className="-mx-[0.035em] inline-block overflow-hidden px-[0.035em] align-bottom [perspective:800px]" style={{ marginRight: mode === "words" ? "0.24em" : 0 }}>
          <span data-split-piece className="inline-block will-change-transform">{piece === " " ? "\u00A0" : piece}</span>
        </span>
      ))}
    </Tag>
  );
}
