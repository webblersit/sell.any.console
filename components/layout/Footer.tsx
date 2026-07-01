"use client";

import Link from "next/link";
import { Instagram, MessageCircle, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { SITE, NAV_LINKS } from "@/constants/site";
import { Reveal } from "@/components/ui/Reveal";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] bg-void pt-20 pb-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1fr_auto_auto_auto]">
          {/* Brand */}
          <Reveal>
            <div className="flex flex-col gap-6">
              <Link
                href="#"
                className="font-display text-2xl font-medium tracking-tight text-ink"
              >
                Sell<span className="text-cyan">Any</span>Console
              </Link>
              <p className="max-w-[280px] text-sm leading-relaxed text-fog">
                UAE&apos;s most trusted console buyer. Instant cash, free home pickup
                across all 7 Emirates.
              </p>
              <div className="flex items-center gap-3">
                {[
                  {
                    icon: <MessageCircle className="size-4" />,
                    href: SITE.whatsapp,
                    label: "WhatsApp",
                  },
                  {
                    icon: <Instagram className="size-4" />,
                    href: SITE.instagram,
                    label: "Instagram",
                  },
                  {
                    icon: <Mail className="size-4" />,
                    href: `mailto:${SITE.email}`,
                    label: "Email",
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-fog transition-all hover:border-cyan/40 hover:text-cyan"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Navigation */}
          <Reveal delay={0.05}>
            <div>
              <h4 className="mb-6 font-mono text-xs uppercase tracking-widest text-smoke">
                Navigation
              </h4>
              <ul className="flex flex-col gap-4">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      data-cursor="hover"
                      className="text-sm text-fog transition-colors hover:text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.1}>
            <div>
              <h4 className="mb-6 font-mono text-xs uppercase tracking-widest text-smoke">
                Contact
              </h4>
              <ul className="flex flex-col gap-4 text-sm text-fog">
                <li>
                  <a
                    href={SITE.whatsapp}
                    data-cursor="hover"
                    className="flex items-center gap-2 transition-colors hover:text-ink"
                  >
                    <MessageCircle className="size-4 text-cyan" />
                    {SITE.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    data-cursor="hover"
                    className="flex items-center gap-2 transition-colors hover:text-ink"
                  >
                    <Mail className="size-4 text-electric" />
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 text-violet" />
                  {SITE.location}
                </li>
              </ul>
            </div>
          </Reveal>

          {/* CTA */}
          <Reveal delay={0.15}>
            <div className="flex flex-col gap-4">
              <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-smoke">
                Ready to sell?
              </h4>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-violet px-6 py-3 text-sm font-medium text-ink transition-shadow hover:shadow-glow"
              >
                Start on WhatsApp
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="tel:+971509017033"
                data-cursor="hover"
                className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-fog transition-all hover:border-white/20 hover:text-ink"
              >
                Call Us Directly
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 sm:flex-row">
          <p className="text-xs text-smoke">
            © {year} SellAnyConsole. All rights reserved.
          </p>
          <p className="text-xs text-smoke">
            Serving Dubai · Abu Dhabi · Sharjah · All UAE
          </p>
        </div>
      </div>
    </footer>
  );
}
