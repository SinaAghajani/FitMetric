"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";

interface ResultHeroProps {
  bmi: number;
  status: string;
  name?: string;
}

export default function ResultHero({ bmi, status, name }: ResultHeroProps) {
  return (
    <section
      dir="rtl"
      className="relative overflow-hidden rounded-4xl border border-white/6 bg-white/2.5 p-8 sm:p-10"
    >
      <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-primary/10 blur-[80px]" />

      <div className="relative flex flex-col items-center text-center">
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
            duration: 0.6,
            type: "spring",
          }}
          className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold text-primary-light"
        >
          <Sparkles size={14} />
          نتیجه ارزیابی آماده است
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.15,
          }}
          className="text-3xl font-black"
        >
          {name ? `${name}، ` : ""}
          وضعیتت خوب به نظر می‌رسه
        </motion.h1>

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
            delay: 0.3,
            duration: 0.6,
          }}
          className="mt-8 flex h-44 w-44 flex-col items-center justify-center rounded-full border-10 border-emerald-400/20"
        >
          <span className="text-5xl font-black text-emerald-400">
            {bmi.toFixed(1)}
          </span>

          <span className="mt-1 text-[10px] text-muted">BMI</span>
        </motion.div>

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
            delay: 0.7,
          }}
          className="mt-6 flex items-center gap-2 rounded-full bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-400"
        >
          <CheckCircle2 size={15} />
          {status}
        </motion.div>
      </div>
    </section>
  );
}
