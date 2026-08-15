"use client";

import { motion } from "framer-motion";
import BMIGauge from "@/components/charts/BMIGauge";
import type { BMIResult } from "@/lib/bmi";

interface BMICardProps {
  bmi: BMIResult;
}

export default function BMICard({ bmi }: BMICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-white/6 bg-white/2.5 p-6 backdrop-blur-xl"
    >
      <div className="mb-2">
        <p className="text-xs font-medium text-muted">شاخص توده بدنی</p>
      </div>

      <BMIGauge bmi={bmi} />
    </motion.div>
  );
}
