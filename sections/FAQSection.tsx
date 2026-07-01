"use client";

import { FAQS } from "@/constants/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal } from "@/components/ui/Reveal";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion";

export function FAQSection() {
  return (
    <section id="faq" className="relative overflow-hidden bg-void py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-electric/8 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Reveal className="mb-16 flex flex-col items-center gap-4 text-center">
          <SectionTag index="07">FAQ</SectionTag>
          <h2 className="font-display text-clamp-lg font-bold tracking-tighter text-ink">
            Common questions.
          </h2>
          <p className="max-w-md text-base text-fog">
            Everything you need to know before selling. Still unsure?
            WhatsApp us — we reply in under 10 minutes.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
