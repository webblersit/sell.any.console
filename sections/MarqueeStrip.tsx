"use client";

import { Marquee } from "@/components/ui/Marquee";
import { ShieldCheck, Zap, Truck, Star } from "lucide-react";

const ITEMS = [
  { icon: <ShieldCheck className="size-4 text-cyan" />, text: "100% Trusted Buyers" },
  { icon: <Zap className="size-4 text-electric" />, text: "10-Min Quote Guarantee" },
  { icon: <Truck className="size-4 text-violet" />, text: "Free UAE Home Pickup" },
  { icon: <Star className="size-4 text-cyan" />, text: "Instant Cash on Collection" },
  { icon: <ShieldCheck className="size-4 text-electric" />, text: "Best Market Prices" },
  { icon: <Zap className="size-4 text-violet" />, text: "No Hidden Fees" },
  { icon: <Truck className="size-4 text-cyan" />, text: "All 7 Emirates Covered" },
  { icon: <Star className="size-4 text-electric" />, text: "1000+ Consoles Bought" },
];

export function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] bg-void/90 py-4 backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent" />

      <Marquee>
        {ITEMS.map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-fog"
          >
            {item.icon}
            {item.text}
            <span className="ml-4 text-white/20">—</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
