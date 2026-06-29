import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base styles
          "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed",
          // Size variants
          {
            "px-5 py-2.5 text-sm": size === "sm",
            "px-8 py-4 text-base": size === "md",
            "px-10 py-5 text-lg": size === "lg",
          },
          // Color variants
          {
            "bg-purple-600 hover:bg-purple-700 text-white hover:shadow-lg hover:shadow-purple-500/25 hover:-translate-y-0.5":
              variant === "primary",
            "border border-white/10 hover:border-white/30 text-white hover:bg-white/5":
              variant === "secondary",
            "text-purple-400 hover:text-purple-300 hover:bg-purple-500/10":
              variant === "ghost",
          },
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
export default Button;
