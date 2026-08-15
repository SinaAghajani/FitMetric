"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import type { BMIResult } from "@/lib/bmi";

interface BMIGaugeProps {
  bmi: BMIResult;
}

const STATUS_COLORS = {
  underweight: {
    text: "text-sky-400",
    stroke: "stroke-sky-400",
    bg: "bg-sky-400/10",
  },
  normal: {
    text: "text-emerald-400",
    stroke: "stroke-emerald-400",
    bg: "bg-emerald-400/10",
  },
  overweight: {
    text: "text-amber-400",
    stroke: "stroke-amber-400",
    bg: "bg-amber-400/10",
  },
  obesity: {
    text: "text-rose-400",
    stroke: "stroke-rose-400",
    bg: "bg-rose-400/10",
  },
};

function getGaugePercentage(value: number) {
  const min = 15;
  const max = 40;

  return Math.min(Math.max(((value - min) / (max - min)) * 100, 0), 100);
}

export default function BMIGauge({ bmi }: BMIGaugeProps) {
  const colors = STATUS_COLORS[bmi.status];

  const percentage = getGaugePercentage(bmi.value);

  const radius = 90;
  const circumference = 2 * Math.PI * radius;

  const strokeOffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-64 w-64">
        <svg viewBox="0 0 220 220" className="-rotate-90 h-full w-full">
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            className="text-white/6"
          />

          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            className={colors.stroke}
            initial={{
              strokeDashoffset: circumference,
            }}
            animate={{
              strokeDashoffset: strokeOffset,
            }}
            transition={{
              duration: 1.4,
              ease: "easeOut",
            }}
            style={{
              strokeDasharray: circumference,
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 0.5,
              duration: 0.5,
            }}
            className={`text-5xl font-black ${colors.text}`}
          >
            {bmi.value.toFixed(1)}
          </motion.div>

          <span className="mt-1 text-xs font-medium text-muted">
            شاخص توده بدنی
          </span>
        </div>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.8,
        }}
        className={`
          mt-2 inline-flex items-center gap-2
          rounded-full px-4 py-2
          text-sm font-bold
          ${colors.bg}
          ${colors.text}
        `}
      >
        <Activity size={15} />

        {bmi.label}
      </motion.div>

      <p className="mt-4 max-w-sm text-center text-xs leading-6 text-muted">
        {bmi.description}
      </p>
    </div>
  );
}
