"use client";

import { motion } from "framer-motion";
import { Dumbbell, Gauge, Ruler, Weight } from "lucide-react";

interface StatsGridProps {
  height: number;
  weight: number;
  fitnessScore: number;
  exerciseHours: number;
}

export default function StatsGrid({
  height,
  weight,
  fitnessScore,
  exerciseHours,
}: StatsGridProps) {
  const stats = [
    {
      label: "قد",
      value: height,
      unit: "سانتی‌متر",
      icon: Ruler,
    },
    {
      label: "وزن",
      value: weight,
      unit: "کیلوگرم",
      icon: Weight,
    },
    {
      label: "امتیاز تناسب",
      value: fitnessScore,
      unit: "از ۱۰۰",
      icon: Gauge,
    },
    {
      label: "ورزش هفتگی",
      value: exerciseHours,
      unit: "ساعت",
      icon: Dumbbell,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={stat.label}
            initial={{
              opacity: 0,
              y: 16,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.1 + index * 0.08,
            }}
            className="rounded-2xl border border-white/6 bg-white/2.5 p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/4 text-muted">
                <Icon size={15} />
              </div>

              <span className="text-[9px] text-muted">{stat.label}</span>
            </div>

            <div className="mt-4">
              <span className="text-xl font-black">{stat.value}</span>

              <span className="mr-1 text-[9px] text-muted">{stat.unit}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
