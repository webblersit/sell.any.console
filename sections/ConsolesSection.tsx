"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CONSOLES, SITE } from "@/constants/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

function ConsoleCard({ item, index }: { item: (typeof CONSOLES)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const isPS = item.brand === "playstation";

  return (
    <motion.article ref={ref} initial={{ scale: .96, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: false, amount: .16 }} transition={{ duration: .7, ease: [0.16, 1, 0.3, 1] }} className="sticky mb-10 h-[72svh] min-h-[580px] overflow-hidden rounded-[2rem] border border-white/10 bg-card shadow-[0_-20px_80px_rgba(0,0,0,.45)]" style={{ top: `${80 + Math.min(index, 4) * 8}px` }}>
      <div className="grid h-full lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative z-10 flex flex-col justify-between border-b border-white/10 p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
          <div className="flex items-center justify-between">
            <span className={cn("font-mono text-xs uppercase tracking-[.3em]", isPS ? "text-cyan" : "text-emerald-400")}>{isPS ? "PlayStation" : "Xbox"}</span>
            <span className="font-mono text-xs text-smoke">{String(index + 1).padStart(2, "0")} / 08</span>
          </div>
          <div>
            {item.tag && <span className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-fog">{item.tag}</span>}
            <h3 className="max-w-md font-display text-[clamp(2.7rem,6vw,6.5rem)] font-bold leading-[.84] tracking-[-.06em] text-ink">{item.name}</h3>
            <div className="mt-7 flex items-end gap-3"><span className="pb-1 text-sm text-smoke">from</span><span className={cn("font-display text-3xl font-bold", isPS ? "text-cyan" : "text-emerald-400")}>AED {item.priceFrom.toLocaleString()}</span></div>
          </div>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="group flex w-fit items-center gap-3 text-sm font-medium text-ink" data-cursor="hover">Get this quote <span className="flex size-10 items-center justify-center rounded-full border border-white/15 group-hover:border-cyan/50 group-hover:bg-cyan/10"><ArrowUpRight className="size-4" /></span></a>
        </div>
        <div className="relative min-h-0 overflow-hidden bg-black">
          <motion.div style={{ y: imageY }} className="absolute -inset-y-[6%] inset-x-0"><Image src={`/consoles/${item.id}.png`} alt={`${item.name} console render`} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition-transform duration-1000 hover:scale-[1.035]" priority={index < 2} /></motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
          <span className="absolute bottom-7 right-7 font-mono text-[10px] uppercase tracking-[.25em] text-white/50">Scroll to explore</span>
        </div>
      </div>
    </motion.article>
  );
}

export function ConsolesSection() {
  return <section id="consoles" className="relative bg-void py-28 sm:py-36"><div className="mx-auto max-w-[1400px] px-6 lg:px-12">
    <Reveal className="mb-20 grid items-end gap-8 lg:grid-cols-2"><div><SectionTag index="03">Supported Consoles</SectionTag><h2 className="mt-5 font-display text-clamp-xl font-bold leading-[.9] tracking-tighter text-ink">We buy<br /><span className="text-fog">them all.</span></h2></div><p className="max-w-md text-base leading-relaxed text-fog lg:justify-self-end">Eight consoles. One simple process. Scroll through the stack, choose your model, and get a fixed quote in minutes.</p></Reveal>
    <div>{CONSOLES.map((item, index) => <ConsoleCard key={item.id} item={item} index={index} />)}</div>
    <Reveal className="mt-16 text-center"><p className="text-sm text-fog">Not sure about your model? Send photos on WhatsApp and we&apos;ll identify it for you.</p></Reveal>
  </div></section>;
}
