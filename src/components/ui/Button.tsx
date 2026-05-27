import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const variants = {
      primary:
        "bg-brand-600 text-white hover:bg-brand-500 border border-brand-500/50",
      secondary:
        "bg-surface-elevated text-foreground hover:bg-brand-50 border theme-border dark:hover:bg-industrial-800",
      ghost:
        "text-foreground-secondary hover:text-brand-700 hover:bg-brand-50/70 dark:hover:text-white dark:hover:bg-industrial-800/50",
      outline:
        "border border-brand-600/40 text-brand-800 hover:bg-brand-50 hover:border-brand-700 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-950/50 dark:hover:border-brand-400",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-display font-medium",
          "transition-transform duration-200 ease-out hover:scale-[1.03] active:scale-[0.97]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
          "disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
