"use client";

import { motion } from "framer-motion";
import { Scale } from "lucide-react";

interface WeightRangeChartProps {
  currentWeight: number;
  minWeight: number;
  maxWeight: number;
}

export default function WeightRangeChart({
  currentWeight,
  minWeight,
  maxWeight,
}: WeightRangeChartProps) {
  const range = maxWeight - minWeight;

  const padding = Math.max(range * 0.7, 5);

  const chartMin = Math.max(20, minWeight - padding);

  const chartMax = maxWeight + padding;

  const totalRange = chartMax - chartMin;

  const currentPosition = ((currentWeight - chartMin) / totalRange) * 100;

  const healthyStart = ((minWeight - chartMin) / totalRange) * 100;

  const healthyWidth = ((maxWeight - minWeight) / totalRange) * 100;

  const clampedPosition = Math.min(Math.max(currentPosition, 0), 100);

  const isInside = currentWeight >= minWeight && currentWeight <= maxWeight;

  return (
    <div className="w-full">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
          <Scale size={18} />
        </div>

        <div>
          <h3 className="text-sm font-bold">محدوده وزن مناسب</h3>

          <p className="mt-1 text-[10px] text-muted">بر اساس قد شما</p>
        </div>
      </div>

      <div className="relative px-1 pt-12">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.7,
            y: 10,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            delay: 0.4,
            duration: 0.5,
          }}
          className="absolute top-0 z-10 -translate-x-1/2"
          style={{
            left: `${clampedPosition}%`,
          }}
        >
          <div
            className={`
              rounded-xl px-3 py-2
              text-xs font-black
              shadow-lg
              ${
                isInside
                  ? "bg-emerald-400 text-slate-950"
                  : "bg-primary text-white"
              }
            `}
          >
            {currentWeight} کیلو
          </div>

          <div
            className={`
              mx-auto h-3 w-px
              ${isInside ? "bg-emerald-400" : "bg-primary"}
            `}
          />
        </motion.div>

        <div className="relative h-3 overflow-hidden rounded-full bg-white/6">
          <motion.div
            initial={{
              width: 0,
            }}
            animate={{
              width: `${healthyWidth}%`,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: "easeOut",
            }}
            style={{
              left: `${healthyStart}%`,
            }}
            className="absolute top-0 h-full rounded-full bg-emerald-400/80"
          />

          <motion.div
            initial={{
              scale: 0,
            }}
            animate={{
              scale: 1,
            }}
            transition={{
              delay: 0.9,
              type: "spring",
            }}
            style={{
              left: `${clampedPosition}%`,
            }}
            className={`
              absolute top-1/2
              h-5 w-5
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              border-4
              border-background
              shadow-lg
              ${isInside ? "bg-emerald-400" : "bg-primary"}
            `}
          />
        </div>

        <div className="relative mt-4 h-6 text-[10px] text-muted">
          <span
            className="absolute -translate-x-1/2"
            style={{
              left: `${healthyStart}%`,
            }}
          >
            {minWeight} کیلو
          </span>

          <span
            className="absolute -translate-x-1/2"
            style={{
              left: `${healthyStart + healthyWidth}%`,
            }}
          >
            {maxWeight} کیلو
          </span>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/6 bg-white/2.5 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">محدوده محاسبه‌شده</span>

          <span className="text-sm font-black">
            {minWeight} تا {maxWeight} کیلوگرم
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted">وضعیت وزن فعلی</span>

          <span
            className={`text-xs font-bold ${
              isInside ? "text-emerald-400" : "text-amber-400"
            }`}
          >
            {isInside ? "داخل محدوده" : "خارج از محدوده"}
          </span>
        </div>
      </div>
    </div>
  );
}
