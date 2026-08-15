import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "glass" | "interactive";
  padding?: "none" | "sm" | "md" | "lg";
}

const variants = {
  default: "border border-white/[0.06] bg-[var(--card)]",

  glass: "border border-white/[0.07] bg-white/[0.025] backdrop-blur-xl",

  interactive:
    "border border-white/[0.06] bg-[var(--card)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:bg-[var(--card-hover)]",
};

const paddings = {
  none: "p-0",
  sm: "p-3",
  md: "p-5",
  lg: "p-6 sm:p-7",
};

export default function Card({
  children,
  variant = "default",
  padding = "md",
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`
        rounded-3xl
        ${variants[variant]}
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
