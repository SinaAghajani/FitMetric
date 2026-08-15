"use client";

import { motion } from "framer-motion";
import { Armchair, Bike, Footprints, Flame } from "lucide-react";
import Card from "@/components/ui/Card";

export type ActivityLevel = "sedentary" | "light" | "moderate" | "very-active";

export interface ActivityData {
  activityLevel: ActivityLevel | "";
}

interface ActivityStepProps {
  data: ActivityData;
  onChange: (data: Partial<ActivityData>) => void;
}

const activities = [
  {
    value: "sedentary" as const,
    title: "کم‌تحرک",
    description: "بیشتر روز را نشسته یا پشت میز هستم.",
    icon: Armchair,
  },
  {
    value: "light" as const,
    title: "فعالیت سبک",
    description: "کمی پیاده‌روی و فعالیت روزمره دارم.",
    icon: Footprints,
  },
  {
    value: "moderate" as const,
    title: "فعال",
    description: "در طول روز تحرک نسبتاً زیادی دارم.",
    icon: Bike,
  },
  {
    value: "very-active" as const,
    title: "بسیار فعال",
    description: "کار یا سبک زندگی من فعالیت زیادی دارد.",
    icon: Flame,
  },
];

export default function ActivityStep({ data, onChange }: ActivityStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-7">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary-light">
          <Footprints size={17} />
          میزان تحرک
        </div>

        <h2 className="text-2xl font-black sm:text-3xl">
          در طول روز چقدر فعال هستی؟
        </h2>

        <p className="mt-3 text-sm leading-7 text-muted">
          فعالیت‌های روزمره، پیاده‌روی و میزان تحرک خودت را در نظر بگیر و
          نزدیک‌ترین گزینه را انتخاب کن.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          const selected = data.activityLevel === activity.value;

          return (
            <motion.button
              key={activity.value}
              type="button"
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.07,
              }}
              onClick={() =>
                onChange({
                  activityLevel: activity.value,
                })
              }
              className="text-right"
            >
              <Card
                variant="interactive"
                padding="md"
                className={`
                  relative overflow-hidden
                  ${
                    selected
                      ? "border-primary/40 bg-primary/[0.08] shadow-lg shadow-primary/10"
                      : ""
                  }
                `}
              >
                {selected && (
                  <motion.div
                    layoutId="activity-selected"
                    className="absolute right-0 top-0 h-full w-1 bg-primary"
                  />
                )}

                <div className="flex items-start gap-4">
                  <div
                    className={`
                      flex h-12 w-12 shrink-0 items-center justify-center
                      rounded-2xl transition-all duration-300
                      ${
                        selected
                          ? "bg-primary text-white"
                          : "bg-white/5 text-primary-light"
                      }
                    `}
                  >
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-bold">{activity.title}</h3>

                      <div
                        className={`
                          h-4 w-4 shrink-0 rounded-full border
                          ${
                            selected
                              ? "border-[5px] border-primary"
                              : "border-white/20"
                          }
                        `}
                      />
                    </div>

                    <p className="mt-2 text-xs leading-6 text-muted">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
