"use client";

import { motion } from "framer-motion";
import {
  Bike,
  Dumbbell,
  HeartPulse,
  PersonStanding,
  Trophy,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Slider from "@/components/ui/Slider";

import type { ExerciseType } from "@/types/assessment";

export interface ExerciseData {
  exerciseHours: number;
  exerciseType: ExerciseType[];
}

interface ExerciseStepProps {
  data: ExerciseData;
  onChange: (data: Partial<ExerciseData>) => void;
}

const exerciseTypes = [
  {
    value: "strength" as const,
    title: "تمرین قدرتی",
    icon: Dumbbell,
  },
  {
    value: "cardio" as const,
    title: "هوازی",
    icon: HeartPulse,
  },
  {
    value: "team" as const,
    title: "ورزش تیمی",
    icon: Trophy,
  },
  {
    value: "flexibility" as const,
    title: "انعطاف‌پذیری",
    icon: PersonStanding,
  },
  {
    value: "mixed" as const,
    title: "ترکیبی",
    icon: Bike,
  },
];

export default function ExerciseStep({ data, onChange }: ExerciseStepProps) {
  const toggleExerciseType = (type: ExerciseType) => {
    const selectedTypes = data.exerciseType ?? [];

    if (selectedTypes.includes(type)) {
      onChange({
        exerciseType: selectedTypes.filter((item) => item !== type),
      });

      return;
    }

    if (selectedTypes.length >= 3) {
      return;
    }

    onChange({
      exerciseType: [...selectedTypes, type],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-7">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary-light">
          <Dumbbell size={17} />
          ورزش هفتگی
        </div>

        <h2 className="text-2xl font-black sm:text-3xl">
          چقدر در هفته ورزش می‌کنی؟
        </h2>

        <p className="mt-3 text-sm leading-7 text-muted">
          میانگین زمان ورزش هفتگی خودت را انتخاب کن.
        </p>
      </div>

      <Card variant="glass" padding="lg" className="mb-5">
        <Slider
          label="زمان ورزش هفتگی"
          value={data.exerciseHours}
          min={0}
          max={20}
          step={0.5}
          unit="ساعت"
          onChange={(value) =>
            onChange({
              exerciseHours: value,
            })
          }
        />

        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-primary/[0.06] p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
            <Dumbbell size={18} />
          </div>

          <div>
            <div className="text-xs font-bold">
              {data.exerciseHours === 0
                ? "هنوز ورزش منظمی ندارم"
                : `${data.exerciseHours} ساعت فعالیت در هفته`}
            </div>

            <div className="mt-1 text-[10px] text-muted">
              مقدار تقریبی را انتخاب کن.
            </div>
          </div>
        </div>
      </Card>

      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <label className="text-sm font-bold">
            بیشتر چه نوع ورزشی انجام می‌دهی؟
          </label>

          <span className="text-[10px] text-muted">حداکثر ۳ مورد</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {exerciseTypes.map((exercise) => {
            const Icon = exercise.icon;

            const selected =
              data.exerciseType?.includes(exercise.value) ?? false;

            const maxReached = (data.exerciseType?.length ?? 0) >= 3;

            const disabled = !selected && maxReached;

            return (
              <button
                key={exercise.value}
                type="button"
                disabled={disabled}
                onClick={() => toggleExerciseType(exercise.value)}
                className={`
                  rounded-2xl border p-4 text-right
                  transition-all duration-300
                  ${
                    selected
                      ? "border-primary/40 bg-primary/10 shadow-lg shadow-primary/10"
                      : disabled
                        ? "cursor-not-allowed border-white/4 bg-white/1.5 opacity-40"
                        : "border-white/6 bg-white/2.5 hover:border-white/12 hover:bg-white/4"
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`
                      flex h-10 w-10 items-center justify-center
                      rounded-xl
                      ${
                        selected
                          ? "bg-primary text-white"
                          : "bg-white/5 text-muted"
                      }
                    `}
                  >
                    <Icon size={18} />
                  </div>

                  <div
                    className={`
                      flex h-5 w-5 items-center justify-center
                      rounded-full border
                      ${
                        selected
                          ? "border-primary bg-primary"
                          : "border-white/20"
                      }
                    `}
                  >
                    {selected && (
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12l4 4L19 6" />
                      </svg>
                    )}
                  </div>
                </div>

                <div className="mt-4 text-xs font-bold">{exercise.title}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] text-muted">
          <span>{data.exerciseType?.length ?? 0} مورد انتخاب شده</span>

          {(data.exerciseType?.length ?? 0) >= 3 && (
            <span className="text-primary-light">حداکثر انتخاب تکمیل شد</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
