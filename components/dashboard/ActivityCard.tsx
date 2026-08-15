"use client";

import { motion } from "framer-motion";
import ActivityChart from "@/components/charts/ActivityChart";
import type { ActivityLevel } from "@/types/assessment";

interface ActivityCardProps {
  activityLevel: ActivityLevel;
  exerciseHours: number;
}

export default function ActivityCard({
  activityLevel,
  exerciseHours,
}: ActivityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.2,
      }}
      className="rounded-3xl border border-white/6 bg-white/2.5 p-6 backdrop-blur-xl"
    >
      <ActivityChart
        activityLevel={activityLevel}
        exerciseHours={exerciseHours}
      />
    </motion.div>
  );
}
