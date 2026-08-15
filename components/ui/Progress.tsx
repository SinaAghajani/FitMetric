"use client";

interface ProgressProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  animated?: boolean;
  className?: string;
}

export default function Progress({
  value,
  max = 100,
  size = "md",
  showValue = false,
  animated = true,
  className = "",
}: ProgressProps) {
  const safeValue = Math.min(Math.max(value, 0), max);

  const percentage = (safeValue / max) * 100;

  const sizes = {
    sm: "h-1",
    md: "h-1.5",
    lg: "h-2.5",
  };

  return (
    <div className={`w-full ${className}`}>
      <div
        className={`
          w-full
          overflow-hidden
          rounded-full
          bg-white/6
          ${sizes[size]}
        `}
        role="progressbar"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={`
            h-full
            rounded-full
            bg-linear-to-l
            from-primary
            to-violet-300
            ${animated ? "transition-all duration-700 ease-out" : ""}
          `}
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      {showValue && (
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-muted">پیشرفت</span>

          <span className="font-bold text-foreground">
            {Math.round(percentage)}٪
          </span>
        </div>
      )}
    </div>
  );
}
