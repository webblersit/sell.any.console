"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn("border-b border-white/10", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-cursor="hover"
        className={cn(
          "group flex flex-1 items-center justify-between gap-6 py-7 text-left font-display text-xl sm:text-2xl tracking-tight text-ink transition-colors hover:text-cyan",
          className
        )}
        {...props}
      >
        {children}
        <Plus
          strokeWidth={1.5}
          className="size-6 shrink-0 text-fog transition-transform duration-500 group-data-[state=open]:rotate-45 group-data-[state=open]:text-cyan"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className="overflow-hidden text-fog data-[state=closed]:animate-[accordion-up_0.35s_ease] data-[state=open]:animate-[accordion-down_0.35s_ease]"
      {...props}
    >
      <div className={cn("pb-7 pr-12 text-base leading-relaxed sm:text-lg", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
}
