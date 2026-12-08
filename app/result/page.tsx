"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, RefreshCcw } from "lucide-react";
import { motion } from "framer-motion";

import ResultDashboard from "@/components/dashboard/ResultDashboard";
import {
  calculateAll,
  type CalculationInput,
  type CalculationResult,
} from "@/lib/calculations";

interface StoredAssessment extends CalculationInput {
  name?: string;
}

interface AssessmentResult {
  input: CalculationInput;
  result: CalculationResult;
  name?: string;
}

export default function ResultPage() {
  const [assessment, setAssessment] = useState<AssessmentResult | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("fitmetric-assessment");

    if (!stored) {
      setLoading(false);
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
        setAssessment(null);
        setLoading(false);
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

      setAssessment({
        input,
        result,
        name: parsed.name,
      });
    } catch {
      setAssessment(null);
    }

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center px-5"
      >
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="text-center"
        >
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-black/10 border-t-primary dark:border-white/10" />

          <p className="mt-4 text-xs text-muted">در حال آماده‌سازی نتیجه...</p>
        </motion.div>
      </main>
    );
  }

  if (!assessment) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center px-5"
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="w-full max-w-md rounded-3xl border border-theme bg-white/40 p-8 text-center backdrop-blur-xl dark:bg-white/2.5"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary-light">
            <RefreshCcw size={22} />
          </div>

          <h1 className="mt-5 text-xl font-black">هنوز نتیجه‌ای وجود ندارد</h1>

          <p className="mt-3 text-xs leading-7 text-muted">
            برای مشاهده تحلیل وضعیت بدنی، ابتدا ارزیابی خودت را تکمیل کن.
          </p>

          <Link
            href="/assessment"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3 text-xs font-black text-white! transition-all duration-300 hover:-translate-y-1"
          >
            شروع ارزیابی
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <div dir="rtl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-theme bg-black/3 px-4 py-2.5 text-xs font-bold text-muted transition-all duration-300 hover:bg-black/6 hover:text-foreground dark:bg-white/2.5 dark:hover:bg-white/5"
        >
          <ArrowRight size={14} />
          صفحه اصلی
        </Link>

        <Link
          href="/assessment"
          className="inline-flex items-center gap-2 rounded-xl border border-primary/10 bg-primary/5 px-4 py-2.5 text-xs font-bold text-primary-light transition-all duration-300 hover:bg-primary/10"
        >
          ارزیابی مجدد
          <RefreshCcw size={14} />
        </Link>
      </div>

      <ResultDashboard
        input={assessment.input}
        result={assessment.result}
        name={assessment.name}
      />
    </div>
  );
}
