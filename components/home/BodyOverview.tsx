"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

import {
  calculateAll,
  type CalculationInput,
  type CalculationResult,
} from "@/lib/calculations";

interface StoredAssessment extends CalculationInput {
  name?: string;
}

const activityLabels: Record<CalculationInput["activityLevel"], string> = {
  sedentary: "کم‌تحرک",
  light: "سبک",
  moderate: "متوسط",
  active: "فعال",
  very_active: "بسیار فعال",
};

const goalLabels: Record<CalculationInput["goal"], string> = {
  lose: "کاهش وزن",
  maintain: "حفظ وزن",
  gain: "افزایش وزن",
};

function toPersianNumber(value: number | string) {
  return String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
}

function getBmiMessage(status: CalculationResult["bmi"]["status"]) {
  switch (status) {
    case "underweight":
      return {
        title: "BMI پایین‌تر از محدوده معمول",
        description:
          "بهتر است وضعیت تغذیه و وزن خود را با دقت بیشتری بررسی کنید.",
      };

    case "normal":
      return {
        title: "وضعیت شما در محدوده مناسب است",
        description:
          "BMI شما در محدوده معمول قرار دارد؛ حفظ فعالیت و سبک زندگی متعادل اهمیت دارد.",
      };

    case "overweight":
      return {
        title: "BMI کمی بالاتر از محدوده معمول است",
        description:
          "افزایش فعالیت بدنی و اصلاح تدریجی عادات غذایی می‌تواند مفید باشد.",
      };

    case "obesity":
      return {
        title: "BMI در محدوده چاقی قرار دارد",
        description: "بهتر است برای برنامه‌ریزی ایمن‌تر با متخصص مشورت کنید.",
      };

    default:
      return {
        title: "نتیجه ارزیابی آماده است",
        description: "اطلاعات ارزیابی شما با موفقیت محاسبه شده است.",
      };
  }
}

export default function BodyOverview() {
  const [data, setData] = useState<{
    input: CalculationInput;
    result: CalculationResult;
  } | null>(null);

  useEffect(() => {
    const readAssessment = () => {
      const stored = sessionStorage.getItem("fitmetric-assessment");

      if (!stored) {
        setData(null);
        return;
      }

      try {
        const parsed: StoredAssessment = JSON.parse(stored);

        if (
          !parsed.gender ||
          !parsed.activityLevel ||
          !parsed.goal ||
          !parsed.age ||
          !parsed.height ||
          !parsed.weight
        ) {
          setData(null);
          return;
        }

        const input: CalculationInput = {
          gender: parsed.gender,
          age: parsed.age,
          height: parsed.height,
          weight: parsed.weight,
          activityLevel: parsed.activityLevel,
          exerciseHours: parsed.exerciseHours ?? 0,
          exerciseType: parsed.exerciseType ?? [],
          goal: parsed.goal,
        };

        const result = calculateAll(input);

        setData({
          input,
          result,
        });
      } catch {
        setData(null);
      }
    };

    readAssessment();

    // اگر ارزیابی در تب/صفحه دیگری تغییر کرد،
    // هنگام برگشت به صفحه اطلاعات دوباره خوانده شود.
    const handleFocus = () => readAssessment();

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  const hasAssessment = Boolean(data);

  if (!data) {
    return (
      <div className="relative rounded-4xl border border-theme bg-(--card)/90 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl transition-colors duration-500 sm:p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-muted">نمای کلی وضعیت بدنی</div>

            <div className="mt-1 text-lg font-bold text-foreground">
              هنوز ارزیابی نکرده‌ای
            </div>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
            <Activity size={17} />
          </div>
        </div>

        <div className="rounded-2xl border border-theme bg-(--card-hover)/70 p-5 text-center">
          <div className="text-sm font-bold text-foreground">
            اطلاعاتی برای نمایش وجود ندارد
          </div>

          <p className="mt-2 text-xs leading-6 text-muted">
            ابتدا ارزیابی بدنی خودت را تکمیل کن تا اطلاعات واقعی این بخش نمایش
            داده شود.
          </p>
        </div>
      </div>
    );
  }

  const bmi = data.result.bmi.value;
  const bmiStatus = data.result.bmi.label;

  const weight = data.input.weight;

  const activityLevel = activityLabels[data.input.activityLevel];

  const goal = goalLabels[data.input.goal];

  const exerciseHours = data.input.exerciseHours;

  const fitnessScore = data.result.fitnessScore;

  return (
    <div className="relative rounded-4xl border border-theme bg-(--card)/90 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl transition-colors duration-500 sm:p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="text-xs text-muted">نمای کلی وضعیت بدنی</div>

          <div className="mt-1 text-lg font-bold text-foreground">
            آخرین ارزیابی
          </div>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
          <Activity size={17} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-theme bg-(--card-hover)/70 p-4 transition-colors duration-500">
          <div className="text-xs text-muted">شاخص توده بدنی</div>

          <div className="mt-3 flex items-end gap-2">
            <span className="text-3xl font-black text-foreground">
              {toPersianNumber(bmi.toFixed(1))}
            </span>

            <span
              className={`mb-1 text-xs ${
                data.result.bmi.status === "normal"
                  ? "text-emerald-500"
                  : data.result.bmi.status === "overweight"
                    ? "text-amber-500"
                    : "text-red-400"
              }`}
            >
              {bmiStatus}
            </span>
          </div>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-(--border)">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${Math.min((bmi / 40) * 100, 100)}%`,
              }}
              transition={{
                duration: 1.3,
                delay: 0.3,
              }}
              className="h-full rounded-full bg-linear-to-l from-primary to-violet-300"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-theme bg-(--card-hover)/70 p-4 transition-colors duration-500">
          <div className="text-xs text-muted">وزن فعلی</div>

          <div className="mt-3">
            <span className="text-3xl font-black text-foreground">
              {toPersianNumber(weight)}
            </span>

            <span className="mr-1 text-sm text-muted">کیلو</span>
          </div>

          <div className="mt-4 text-xs text-primary-light">محدوده پیشنهادی</div>

          <div className="mt-1 text-[11px] text-muted">
            {toPersianNumber(data.result.weightRange.min)} تا{" "}
            {toPersianNumber(data.result.weightRange.max)} کیلو
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-theme bg-(--card-hover)/70 p-4 transition-colors duration-500">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-muted">میزان فعالیت</div>

            <div className="mt-1 text-lg font-bold text-foreground">
              {activityLevel}
            </div>
          </div>

          <div className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-[10px] text-emerald-500">
            {toPersianNumber(fitnessScore)}٪
          </div>
        </div>

        <div className="mt-5 flex h-28 items-end gap-2">
          {[35, 48, 42, 67, 55, 72, 82, 64, 78, 88, 76, 94].map(
            (height, index) => (
              <motion.div
                key={index}
                initial={{ height: 0 }}
                animate={{
                  height: `${Math.max(height * (fitnessScore / 100), 8)}%`,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + index * 0.05,
                  ease: "easeOut",
                }}
                className="flex-1 rounded-t-lg bg-linear-to-t from-primary/20 to-primary"
              />
            ),
          )}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-theme bg-primary/8 p-3 transition-colors duration-500">
          <div className="text-[10px] text-muted">ورزش هفتگی</div>

          <div className="mt-1 text-sm font-bold text-foreground">
            {toPersianNumber(exerciseHours)} ساعت
          </div>
        </div>

        <div className="rounded-xl border border-theme bg-emerald-500/8 p-3 transition-colors duration-500">
          <div className="text-[10px] text-muted">سطح فعالیت</div>

          <div className="mt-1 text-sm font-bold text-foreground">
            {activityLevel}
          </div>
        </div>

        <div className="rounded-xl border border-theme bg-amber-500/8 p-3 transition-colors duration-500">
          <div className="text-[10px] text-muted">هدف</div>

          <div className="mt-1 text-sm font-bold text-foreground">{goal}</div>
        </div>
      </div>
    </div>
  );
}
