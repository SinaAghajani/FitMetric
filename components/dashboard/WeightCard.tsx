"use client";

import { motion } from "framer-motion";
import { Scale, Target } from "lucide-react";

interface WeightCardProps {
  currentWeight: number;
  idealWeight: number;
  minWeight: number;
  maxWeight: number;
}

export default function WeightCard({
  currentWeight,
  idealWeight,
  minWeight,
  maxWeight,
}: WeightCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.1,
      }}
      className="rounded-3xl border border-white/6 bg-white/2.5 p-6 backdrop-blur-xl"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
          <Scale size={18} />
        </div>

        <div>
          <h2 className="text-sm font-bold">وضعیت وزن</h2>

          <p className="mt-1 text-[10px] text-muted">بر اساس قد و وزن فعلی</p>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/[0.035] p-4">
          <p className="text-[10px] text-muted">وزن فعلی</p>

          <div className="mt-2 flex items-end gap-1">
            <span className="text-2xl font-black">{currentWeight}</span>

            <span className="mb-1 text-[10px] text-muted">کیلو</span>
          </div>
        </div>

        <div className="rounded-2xl bg-primary/10 p-4">
          <p className="text-[10px] text-muted">وزن پیشنهادی</p>

          <div className="mt-2 flex items-end gap-1">
            <span className="text-2xl font-black text-primary-light">
              {idealWeight}
            </span>

            <span className="mb-1 text-[10px] text-muted">کیلو</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/6 bg-white/2 p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
          <Target size={16} />
        </div>

        <div>
          <p className="text-[10px] text-muted">محدوده وزن مناسب</p>

          <p className="mt-1 text-sm font-black">
            {minWeight} تا {maxWeight} کیلوگرم
          </p>
        </div>
      </div>
    </motion.div>
  );
}
