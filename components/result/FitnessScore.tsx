"use client";

import { motion } from "framer-motion";
import { Activity, Sparkles } from "lucide-react";

interface FitnessScoreProps {
  score: number;
}

function getScoreInfo(score: number) {
  if (score >= 80) {
    return {
      label: "عالی",
      description: "سطح فعالیت و وضعیت کلی تناسب اندام شما بسیار خوب است.",
    };
  }

  if (score >= 60) {
    return {
      label: "خوب",
      description: "وضعیت تناسب اندام شما مناسب است و جای پیشرفت هم دارید.",
    };
  }

  if (score >= 40) {
    return {
      label: "متوسط",
      description:
        "با کمی افزایش فعالیت می‌توانید وضعیت تناسب اندام خود را بهتر کنید.",
    };
  }

  return {
    label: "نیازمند بهبود",
    description:
      "افزایش تدریجی فعالیت روزانه می‌تواند به بهبود وضعیت شما کمک کند.",
  };
}

export default function FitnessScore({ score }: FitnessScoreProps) {
  const normalizedScore = Math.min(100, Math.max(0, score));

  const info = getScoreInfo(normalizedScore);

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.6,
      }}
      dir="rtl"
      className="rounded-3xl border border-white/6 bg-white/2.5 p-6 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
            <Activity size={18} />
          </div>

          <div>
            <h2 className="text-sm font-black">امتیاز تناسب اندام</h2>

            <p className="mt-1 text-[10px] text-muted">
              بر اساس فعالیت و سبک زندگی
            </p>
          </div>
        </div>

        <Sparkles size={16} className="text-primary-light" />
      </div>

      <div className="mt-8 flex flex-col items-center">
        <div className="relative flex h-48 w-48 items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="100"
              cy="100"
              r="78"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              className="text-white/5"
            />

            <motion.circle
              cx="100"
              cy="100"
              r="78"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="round"
              className="text-primary"
              strokeDasharray={2 * Math.PI * 78}
              initial={{
                strokeDashoffset: 2 * Math.PI * 78,
              }}
              whileInView={{
                strokeDashoffset:
                  2 * Math.PI * 78 * (1 - normalizedScore / 100),
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1.3,
                ease: "easeOut",
              }}
            />
          </svg>

          <div className="relative text-center">
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.7,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.3,
                duration: 0.5,
              }}
              className="text-5xl font-black text-primary-light"
            >
              {Math.round(normalizedScore)}
            </motion.div>

            <p className="mt-1 text-[10px] text-muted">از ۱۰۰</p>
          </div>
        </div>

        <div className="mt-5 rounded-full bg-primary/10 px-5 py-2 text-xs font-black text-primary-light">
          {info.label}
        </div>

        <p className="mt-4 max-w-sm text-center text-xs leading-7 text-muted">
          {info.description}
        </p>
      </div>
    </motion.div>
  );
}
