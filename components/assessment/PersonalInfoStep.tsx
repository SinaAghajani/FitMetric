"use client";

import { motion } from "framer-motion";
import { UserRound, Venus, Mars } from "lucide-react";
import Card from "@/components/ui/Card";
import Slider from "@/components/ui/Slider";

export type Gender = "male" | "female" | "other";

export interface PersonalInfoData {
  gender: Gender | "";
  age: number;
  height: number;
  weight: number;
}

interface PersonalInfoStepProps {
  data: PersonalInfoData;
  onChange: (data: Partial<PersonalInfoData>) => void;
}

const genders = [
  {
    value: "male" as const,
    title: "مرد",
    icon: Mars,
  },
  {
    value: "female" as const,
    title: "زن",
    icon: Venus,
  },
];

export default function PersonalInfoStep({
  data,
  onChange,
}: PersonalInfoStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
      className="space-y-7"
    >
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary-light">
          <UserRound size={17} />
          اطلاعات پایه
        </div>

        <h2 className="text-2xl font-black sm:text-3xl">کمی درباره خودت بگو</h2>

        <p className="mt-3 text-sm leading-7 text-muted">
          برای شروع ارزیابی، اطلاعات پایه بدنی خودت را وارد کن.
        </p>
      </div>

      <div>
        <label className="mb-3 block text-sm font-bold">جنسیت</label>

        <div className="grid grid-cols-2 gap-3">
          {genders.map((gender) => {
            const Icon = gender.icon;
            const selected = data.gender === gender.value;

            return (
              <button
                key={gender.value}
                type="button"
                onClick={() =>
                  onChange({
                    gender: gender.value,
                  })
                }
                className={`
                  group flex items-center gap-4 rounded-2xl
                  border p-4 text-right
                  transition-all duration-300
                  ${
                    selected
                      ? "border-primary/50 bg-primary/10 shadow-lg shadow-primary/10"
                      : "border-white/6 bg-white/2.5 hover:border-white/12 hover:bg-white/4"
                  }
                `}
              >
                <div
                  className={`
                    flex h-11 w-11 items-center justify-center rounded-xl
                    transition-all duration-300
                    ${
                      selected
                        ? "bg-primary text-white"
                        : "bg-white/5 text-muted group-hover:text-foreground"
                    }
                  `}
                >
                  <Icon size={20} />
                </div>

                <div>
                  <div className="text-sm font-bold">{gender.title}</div>

                  <div className="mt-1 text-[10px] text-muted">انتخاب کنید</div>
                </div>

                <div className="mr-auto">
                  <div
                    className={`
                      h-4 w-4 rounded-full border
                      transition-all duration-300
                      ${
                        selected
                          ? "border-[5px] border-primary"
                          : "border-white/20"
                      }
                    `}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Card variant="glass" padding="lg">
        <Slider
          label="سن شما"
          value={data.age}
          min={15}
          max={100}
          unit="سال"
          onChange={(value) =>
            onChange({
              age: value,
            })
          }
        />
      </Card>

      <Card variant="glass" padding="lg">
        <Slider
          label="قد شما"
          value={data.height}
          min={120}
          max={220}
          unit="سانتی‌متر"
          onChange={(value) =>
            onChange({
              height: value,
            })
          }
        />
      </Card>

      <Card variant="glass" padding="lg">
        <Slider
          label="وزن شما"
          value={data.weight}
          min={35}
          max={180}
          step={0.5}
          unit="کیلوگرم"
          onChange={(value) =>
            onChange({
              weight: value,
            })
          }
        />
      </Card>
    </motion.div>
  );
}
