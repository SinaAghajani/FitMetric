import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "success";

type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  fullWidth?: boolean;
  loading?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary shadow-lg shadow-primary/20 hover:-translate-y-0.5 hover:shadow-primary/30 hover:bg-primary/90",

  secondary:
    "border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/[0.12]",

  ghost: "bg-transparent hover:bg-white/[0.05]",

  danger: "bg-rose-500/10 border border-rose-500/10 hover:bg-rose-500/15",

  success:
    "bg-emerald-500/10 border border-emerald-500/10 hover:bg-emerald-500/15",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 rounded-xl px-3 text-xs",
  md: "h-11 rounded-xl px-4 text-sm",
  lg: "h-14 rounded-2xl px-6 text-sm",
  icon: "h-11 w-11 rounded-xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  fullWidth = false,
  loading = false,
  disabled,
  className = "",
  ...props
}: ButtonProps) {
  const classes = `
    inline-flex
    items-center
    justify-center
    gap-2
    font-bold
    !text-white
    transition-all
    duration-300
    focus:outline-none
    focus-visible:ring-2
    focus-visible:ring-primary/50
    disabled:pointer-events-none
    disabled:opacity-50
    ${variants[variant]}
    ${sizes[size]}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `;

  const content = loading ? (
    <>
      <span
        className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        aria-hidden="true"
      />
      <span>در حال پردازش...</span>
    </>
  ) : (
    children
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-disabled={disabled || loading}
        tabIndex={disabled || loading ? -1 : undefined}
        className={`
          ${classes}
          ${disabled || loading ? "pointer-events-none opacity-50" : ""}
        `}
      >
        {content}
      </Link>
    );
  }

  return (
    <button {...props} disabled={disabled || loading} className={classes}>
      {content}
    </button>
  );
}
