"use client";

import type { ChangeEvent } from "react";

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  label?: string;
  unit?: string;
  disabled?: boolean;
  showValue?: boolean;
}

export default function Slider({
  value,
  min,
  max,
  step = 1,
  onChange,
  label,
  unit = "",
  disabled = false,
  showValue = true,
}: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(Number(event.target.value));
  };

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="mb-5 flex items-end justify-between gap-4">
          {label && (
            <label className="text-sm font-medium text-muted">{label}</label>
          )}

          {showValue && (
            <div className="text-right">
              <span className="text-2xl font-black text-foreground">
                {value}
              </span>

              {unit && <span className="mr-1 text-xs text-muted">{unit}</span>}
            </div>
          )}
        </div>
      )}

      <div className="relative h-2">
        <div className="absolute inset-0 overflow-hidden rounded-full bg-white/[0.07]">
          <div
            className="h-full rounded-full bg-linear-to-l from-primary to-violet-300 transition-all duration-150"
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>

        <input
          type="range"
          value={value}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          onChange={handleChange}
          className="
            absolute
            inset-0
            h-2
            w-full
            cursor-pointer
            appearance-none
            bg-transparent
            outline-none
            disabled:cursor-not-allowed
            disabled:opacity-50

            [&::-webkit-slider-thumb]:h-5
            [&::-webkit-slider-thumb]:w-5
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-white
            [&::-webkit-slider-thumb]:bg-primary
            [&::-webkit-slider-thumb]:shadow-lg
            [&::-webkit-slider-thumb]:shadow-primary/30
            [&::-webkit-slider-thumb]:transition-transform
            [&::-webkit-slider-thumb]:duration-200
            [&::-webkit-slider-thumb]:hover:scale-110

            [&::-moz-range-thumb]:h-5
            [&::-moz-range-thumb]:w-5
            [&::-moz-range-thumb]:appearance-none
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-white
            [&::-moz-range-thumb]:bg-primary
            [&::-moz-range-thumb]:shadow-lg
          "
        />
      </div>

      <div className="mt-3 flex justify-between text-[11px] text-muted">
        <span>
          {min} {unit}
        </span>

        <span>
          {max} {unit}
        </span>
      </div>
    </div>
  );
}
