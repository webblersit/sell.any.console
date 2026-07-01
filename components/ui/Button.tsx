"use client";

import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/useMagnetic";
import { ArrowUpRight } from "lucide-react";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium tracking-tight transition-colors duration-300 will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:opacity-40 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-electric to-violet text-ink shadow-glow hover:shadow-glow-violet",
        ghost:
          "border border-white/15 text-ink bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]",
        outline: "border border-cyan/40 text-cyan hover:bg-cyan/10",
        link: "text-ink underline-offset-4 hover:text-cyan p-0",
      },
      size: {
        default: "h-14 px-8 text-[15px]",
        sm: "h-11 px-6 text-sm",
        lg: "h-16 px-10 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  magnetic?: boolean;
  icon?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, magnetic = true, icon = true, children, ...props }, _ref) => {
    const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLButtonElement>(0.25);
    return (
      <button
        ref={magnetic ? ref : undefined}
        data-cursor="hover"
        onMouseMove={magnetic ? onMouseMove : undefined}
        onMouseLeave={magnetic ? onMouseLeave : undefined}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
          {icon && (
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          )}
        </span>
      </button>
    );
  }
);
Button.displayName = "Button";

export interface LinkButtonProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  magnetic?: boolean;
  icon?: boolean;
}

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ className, variant, size, magnetic = true, icon = true, children, ...props }, _ref) => {
    const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLAnchorElement>(0.25);
    return (
      <a
        ref={magnetic ? ref : undefined}
        data-cursor="hover"
        onMouseMove={magnetic ? onMouseMove : undefined}
        onMouseLeave={magnetic ? onMouseLeave : undefined}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
          {icon && (
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          )}
        </span>
      </a>
    );
  }
);
LinkButton.displayName = "LinkButton";
