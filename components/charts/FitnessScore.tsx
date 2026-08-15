"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface FitnessScoreProps {
  score: number;
}

function getScoreInfo(score: number) {
  if (score >= 80) {
    return {
      label: "عالی",
      description: "سطح فعالیت و وضعیت کلی شما بسیار خوب است.",
      className: "text-emerald-400",
      bg: "bg-emerald-400/10",
    };
  }

  if (score >= 60) {
    return {
      label: "خوب",
      description: "وضعیت شما مناسب است و جای پیشرفت هم وجود دارد.",
      className: "text-sky-400",
      bg: "bg-sky-400/10",
    };
  }

  if (score >= 40) {
    return {
      label: "متوسط",
      description: "با کمی افزایش فعالیت می‌توانید وضعیت خود را بهتر کنید.",
      className: "text-amber-400",
      bg: "bg-amber-400/10",
    };
  }

  return {
    label: "نیازمند توجه",
    description: "بهتر است فعالیت روزانه و ورزش منظم را به‌تدریج افزایش دهید.",
    className: "text-rose-400",
    bg: "bg-rose-400/10",
  };
}

export default function FitnessScore({ score }: FitnessScoreProps) {
  const safeScore = Math.min(Math.max(score, 0), 100);

  const info = getScoreInfo(safeScore);

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
              <Sparkles size={18} />
            </div>

            <div>
              <h3 className="text-sm font-bold">امتیاز تناسب اندام</h3>

              <p className="mt-1 text-[10px] text-muted">
                بر اساس اطلاعات ارزیابی شما
              </p>
            </div>
          </div>

          <div className="text-left">
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.5,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.6,
                type: "spring",
              }}
              className={`text-3xl font-black ${info.className}`}
            >
              {safeScore}
            </motion.div>

            <div className="text-[9px] text-muted">از ۱۰۰</div>
          </div>
        </div>

        <div className="mt-6">
          <div className="h-3 overflow-hidden rounded-full bg-white/6">
            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: `${safeScore}%`,
              }}
              transition={{
                duration: 1.2,
                delay: 0.3,
                ease: "easeOut",
              }}
              className="h-full rounded-full bg-linear-to-l from-primary to-violet-300"
            />
          </div>

          <div className="mt-2 flex justify-between text-[9px] text-muted">
            <span>۰</span>
            <span>۲۵</span>
            <span>۵۰</span>
            <span>۷۵</span>
            <span>۱۰۰</span>
          </div>
        </div>

        <motion.div
          initial={{
            opacity: 0,
            y: 8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.8,
          }}
          className={`mt-5 rounded-2xl p-4 ${info.bg}`}
        >
          <div className={`text-xs font-black ${info.className}`}>
            وضعیت: {info.label}
          </div>

          <p className="mt-2 text-[11px] leading-6 text-muted">
            {info.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
