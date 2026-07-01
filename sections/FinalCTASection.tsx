"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { SplitText } from "@/components/ui/SplitText";
import { SITE } from "@/constants/site";

export function FinalCTASection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-surface py-32"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-electric/20 to-violet/20 blur-[120px]"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent" />
      </div>

      <motion.div
        style={{ scale, opacity }}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-8"
      >
        {/* Label */}
        <div className="mb-8 flex justify-center">
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 font-mono text-xs uppercase tracking-widest text-fog">
            Ready to sell?
          </span>
        </div>

        {/* Headline */}
        <div className="mb-8 overflow-hidden">
          <SplitText
            as="h2"
            text="Turn Your Console"
            mode="words"
            delay={0.1}
            stagger={0.07}
            className="block font-display text-clamp-xl font-bold leading-tight tracking-tighter text-ink"
          />
          <SplitText
            as="h2"
            text="Into Instant Cash."
            mode="words"
            delay={0.25}
            stagger={0.07}
            className="block font-display text-clamp-xl font-bold leading-tight tracking-tighter text-cyan"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-12 max-w-md text-lg text-fog"
        >
          Free pickup anywhere in the UAE. Paid the moment we arrive.
          No back-and-forth, no lowballing.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.65, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-electric to-violet px-10 py-5 text-lg font-semibold text-ink shadow-[0_0_60px_-8px_rgba(79,123,255,0.7)] transition-shadow hover:shadow-[0_0_80px_-8px_rgba(110,46,255,0.8)]"
          >
            <MessageCircle className="size-5" />
            WhatsApp Us Now
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>

          <a
            href="tel:+971509017033"
            data-cursor="hover"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-10 py-5 text-base font-medium text-fog transition-all hover:border-white/30 hover:text-ink"
          >
            Call {SITE.whatsappDisplay}
            <ArrowUpRight className="size-4" />
          </a>
        </motion.div>

        {/* Mini trust bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
          className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3"
        >
          {["1000+ Consoles Bought", "Same Day Pickup", "No Hidden Fees", "Instant Payment"].map(
            (item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-smoke">
                <span className="h-1 w-1 rounded-full bg-cyan" />
                {item}
              </div>
            )
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
