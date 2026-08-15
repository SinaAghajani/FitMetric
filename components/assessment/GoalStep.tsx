"use client";

import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Scale, Target } from "lucide-react";
import Card from "@/components/ui/Card";

export type Goal = "weight-loss" | "muscle" | "maintain" | "fitness";

export interface GoalData {
  goal: Goal | "";
}

interface GoalStepProps {
  data: GoalData;
  onChange: (data: Partial<GoalData>) => void;
}

const goals = [
  {
    value: "weight-loss" as const,
    title: "کاهش وزن",
    description: "می‌خواهم وزن خود را کاهش دهم.",
    icon: Scale,
  },
  {
    value: "muscle" as const,
    title: "افزایش عضله",
    description: "می‌خواهم عضله و قدرت بیشتری داشته باشم.",
    icon: Dumbbell,
  },
  {
    value: "maintain" as const,
    title: "حفظ وزن",
    description: "می‌خواهم وزن فعلی خود را حفظ کنم.",
    icon: Target,
  },
  {
    value: "fitness" as const,
    title: "تناسب اندام",
    description: "هدف اصلی من داشتن سبک زندگی فعال‌تر است.",
    icon: HeartPulse,
  },
];

export default function GoalStep({ data, onChange }: GoalStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-7">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary-light">
          <Target size={17} />
          هدف شما
        </div>

        <h2 className="text-2xl font-black sm:text-3xl">
          از این ارزیابی چه می‌خواهی؟
        </h2>

        <p className="mt-3 text-sm leading-7 text-muted">
          نزدیک‌ترین هدف به شرایط فعلی خودت را انتخاب کن.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {goals.map((goal, index) => {
          const Icon = goal.icon;
          const selected = data.goal === goal.value;

          return (
            <motion.button
              key={goal.value}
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
                  goal: goal.value,
                })
              }
              className="text-right"
            >
              <Card
                variant="interactive"
                padding="lg"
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
                    layoutId="goal-selected"
                    className="absolute right-0 top-0 h-full w-1 bg-primary"
                  />
                )}

                <div className="flex items-start gap-4">
                  <div
                    className={`
                      flex h-12 w-12 shrink-0 items-center justify-center
                      rounded-2xl
                      transition-all duration-300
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
                      <h3 className="font-bold">{goal.title}</h3>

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
                      {goal.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-amber-400/10 bg-amber-400/4 p-4">
        <p className="text-xs leading-6 text-muted">
          <span className="font-bold text-amber-300">توجه:</span> هدف انتخابی
          شما برای شخصی‌سازی نتیجه استفاده می‌شود و به‌تنهایی تعیین‌کننده وزن
          مناسب یا وضعیت سلامت نیست.
        </p>
      </div>
    </motion.div>
  );
}
