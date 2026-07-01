"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { NAV_LINKS, SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[120] flex justify-center transition-all duration-500",
          scrolled ? "pt-3" : "pt-6"
        )}
      >
        <div
          className={cn(
            "flex w-[94%] max-w-6xl items-center justify-between rounded-full border transition-all duration-500",
            scrolled
              ? "border-white/10 bg-void/70 px-5 py-2.5 backdrop-blur-xl shadow-[0_0_40px_-12px_rgba(79,123,255,0.35)]"
              : "border-transparent bg-transparent px-6 py-4"
          )}
        >
          <Link href="#" data-cursor="hover" className="flex items-center gap-2 font-display text-lg font-medium tracking-tight text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            Sell<span className="text-cyan">Any</span>Console
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-electric to-violet px-5 py-2.5 text-sm font-medium text-ink transition-shadow hover:shadow-glow sm:flex"
            >
              <MessageCircle className="size-4" />
              Sell Now
            </a>
            <button
              data-cursor="hover"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[150] flex flex-col bg-void px-8 py-8"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg text-ink">Menu</span>
              <button
                data-cursor="hover"
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="mt-16 flex flex-1 flex-col justify-center gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  data-cursor="hover"
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-white/10 py-5 font-display text-4xl tracking-tight text-ink transition-colors hover:text-cyan sm:text-5xl"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric to-violet px-6 py-4 text-base font-medium text-ink"
            >
              <MessageCircle className="size-5" />
              Chat on WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      data-cursor="hover"
      className="group relative text-sm font-medium text-fog transition-colors hover:text-ink"
    >
      {label}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyan transition-all duration-300 group-hover:w-full" />
    </a>
  );
}
