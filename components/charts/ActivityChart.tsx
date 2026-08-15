"use client";

import { motion } from "framer-motion";
import { Activity, Bike, Flame, Footprints } from "lucide-react";

import type { ActivityLevel } from "@/types/assessment";

interface ActivityChartProps {
  activityLevel: ActivityLevel;
  exerciseHours: number;
}

const levels: {
  value: ActivityLevel;
  title: string;
  shortTitle: string;
  score: number;
  icon: typeof Activity;
}[] = [
  {
    value: "sedentary",
    title: "کم‌تحرک",
    shortTitle: "کم",
    score: 20,
    icon: Activity,
  },
  {
    value: "light",
    title: "فعالیت سبک",
    shortTitle: "سبک",
    score: 40,
    icon: Footprints,
  },
  {
    value: "moderate",
    title: "فعال",
    shortTitle: "فعال",
    score: 65,
    icon: Bike,
  },
  {
    value: "active",
    title: "بسیار فعال",
    shortTitle: "زیاد",
    score: 80,
    icon: Bike,
  },
  {
    value: "very_active",
    title: "فوق‌العاده فعال",
    shortTitle: "خیلی زیاد",
    score: 95,
    icon: Flame,
  },
];

export default function ActivityChart({
  activityLevel,
  exerciseHours,
}: ActivityChartProps) {
  const currentIndex = levels.findIndex(
    (level) => level.value === activityLevel,
  );

  const currentLevel = levels[currentIndex] ?? levels[0];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
            <Activity size={18} />
          </div>

          <div>
            <h3 className="text-sm font-bold">سطح فعالیت</h3>

            <p className="mt-1 text-[10px] text-muted">بر اساس تحرک روزانه</p>
          </div>
        </div>

        <div className="text-left">
          <div className="text-sm font-black text-primary-light">
            {currentLevel.title}
          </div>

          <div className="mt-1 text-[10px] text-muted">
            {exerciseHours} ساعت ورزش در هفته
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-0 right-0 top-7 h-1 rounded-full bg-white/6" />

        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: `${currentLevel.score}%`,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="absolute right-0 top-7 h-1 rounded-full bg-linear-to-l from-primary to-violet-300"
        />

        <div className="relative grid grid-cols-5">
          {levels.map((level, index) => {
            const Icon = level.icon;

            const active = index <= currentIndex;

            const current = index === currentIndex;

            return (
              <div key={level.value} className="flex flex-col items-center">
                <motion.div
                  initial={{
                    scale: 0,
                  }}
                  animate={{
                    scale: 1,
                  }}
                  transition={{
                    delay: index * 0.12,
                    type: "spring",
                  }}
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-500 ${
                    current
                      ? "border-primary bg-primary text-white shadow-xl shadow-primary/20"
                      : active
                        ? "border-primary/20 bg-primary/10 text-primary-light"
                        : "border-white/6 bg-background text-muted"
                  }`}
                >
                  <Icon size={19} />

                  {current && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: 0.5,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-background bg-primary"
                    />
                  )}
                </motion.div>

                <div
                  className={`mt-3 text-[10px] font-bold ${
                    current
                      ? "text-foreground"
                      : active
                        ? "text-muted"
                        : "text-muted/50"
                  }`}
                >
                  {level.shortTitle}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-7 rounded-2xl border border-white/6 bg-white/2.5 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">ورزش هفتگی</span>

          <span className="text-sm font-black">{exerciseHours} ساعت</span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/6">
          <motion.div
            initial={{
              width: 0,
            }}
            animate={{
              width: `${Math.min((exerciseHours / 10) * 100, 100)}%`,
            }}
            transition={{
              duration: 1,
              delay: 0.4,
            }}
            className="h-full rounded-full bg-linear-to-l from-primary to-violet-300"
          />
        </div>

        <div className="mt-2 flex justify-between text-[9px] text-muted">
          <span>۰ ساعت</span>
          <span>۵ ساعت</span>
          <span>۱۰+ ساعت</span>
        </div>
      </div>
    </div>
  );
}
