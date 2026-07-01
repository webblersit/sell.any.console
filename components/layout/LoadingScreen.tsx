"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    let raf: number;
    const start = performance.now();
    const duration = 2200;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        setTimeout(() => {
          setHide(true);
          document.body.style.overflow = "";
        }, 900);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (hide) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-void"
        animate={done ? { clipPath: "inset(0 0 100% 0)" } : { clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="relative flex flex-col items-center gap-8">
          <div className="relative">
            <span className="font-display text-3xl font-medium tracking-tighter text-ink sm:text-4xl">
              SELL<span className="text-cyan">ANY</span>CONSOLE
            </span>
            <motion.span
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="flex w-56 flex-col gap-2 font-mono text-xs text-smoke sm:w-72">
            <div className="flex items-center justify-between tracking-widest">
              <span>SCANNING ASSETS</span>
              <span className="text-cyan">{progress}%</span>
            </div>
            <div className="h-px w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-electric via-violet to-cyan"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
