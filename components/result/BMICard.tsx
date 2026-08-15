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
      }}
      className="rounded-3xl border border-white/6 bg-white/2.5 p-6"
    >
      <BMIGauge bmi={bmi} />
    </motion.div>
  );
}
