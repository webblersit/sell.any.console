"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { getGsap } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "span";
  once?: boolean;
};

function useReplayReveal<T extends HTMLElement>(y: number, delay: number) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    if (!ref.current) return;

    const element = ref.current;
    const ctx = gsap.context(() => {
      gsap.set(element, { autoAlpha: 0, y, filter: "blur(10px)" });
      const show = () => gsap.to(element, {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.95,
        delay,
        ease: "power4.out",
        overwrite: "auto",
      });
      const hide = (direction: 1 | -1) => gsap.to(element, {
        autoAlpha: 0,
        y: direction * y * 0.65,
        filter: "blur(8px)",
        duration: 0.35,
        ease: "power2.in",
        overwrite: "auto",
      });

      ScrollTrigger.create({
        trigger: element,
        start: "top 88%",
        end: "bottom 12%",
        onEnter: show,
        onEnterBack: show,
        onLeave: () => hide(-1),
        onLeaveBack: () => hide(1),
      });
    }, element);

    return () => ctx.revert();
  }, [delay, y]);

  return ref;
}

export function Reveal({ children, delay = 0, y = 40, className, as = "div" }: RevealProps) {
  const ref = useReplayReveal<HTMLDivElement>(y, delay);
  const Tag = as;
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

export function RevealGroup({ children, className }: { children: ReactNode; className?: string; stagger?: number }) {
  return <div className={className}>{children}</div>;
}

export function RevealItem({ children, className, y = 34 }: { children: ReactNode; className?: string; y?: number }) {
  const ref = useReplayReveal<HTMLDivElement>(y, 0);
  return <div ref={ref} className={className}>{children}</div>;
}
