"use client";

import { motion } from "framer-motion";
import { Flame, HeartPulse, Utensils } from "lucide-react";

interface CalorieCardProps {
  bmr: number;
  tdee: number;
  recommendedCalories: number;
}

export default function CalorieCard({
  bmr,
  tdee,
  recommendedCalories,
}: CalorieCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.3,
      }}
      className="rounded-3xl border border-white/6 bg-white/2.5 p-6 backdrop-blur-xl"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400/10 text-orange-400">
          <Flame size={18} />
        </div>

        <div>
          <h2 className="text-sm font-bold">انرژی روزانه</h2>

          <p className="mt-1 text-[10px] text-muted">
            برآورد تقریبی مصرف انرژی
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between rounded-2xl bg-white/2.5 p-4">
          <div className="flex items-center gap-3">
            <HeartPulse size={16} className="text-muted" />

            <span className="text-xs text-muted">متابولیسم پایه</span>
          </div>

          <span className="text-sm font-black">
            {bmr.toLocaleString("fa-IR")}
            <span className="mr-1 text-[9px] text-muted">kcal</span>
          </span>
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-white/2.5 p-4">
          <div className="flex items-center gap-3">
            <Flame size={16} className="text-orange-400" />

            <span className="text-xs text-muted">مصرف روزانه</span>
          </div>

          <span className="text-sm font-black">
            {tdee.toLocaleString("fa-IR")}
            <span className="mr-1 text-[9px] text-muted">kcal</span>
          </span>
        </div>

        <motion.div
          initial={{ scale: 0.97, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex items-center justify-between rounded-2xl bg-primary/10 p-4"
        >
          <div className="flex items-center gap-3">
            <Utensils size={16} className="text-primary-light" />

            <span className="text-xs font-bold text-primary-light">
              کالری پیشنهادی
            </span>
          </div>

          <span className="text-lg font-black text-primary-light">
            {recommendedCalories.toLocaleString("fa-IR")}
            <span className="mr-1 text-[9px]">kcal</span>
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
