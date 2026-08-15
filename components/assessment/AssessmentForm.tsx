"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Progress from "@/components/ui/Progress";

import StepIndicator from "./StepIndicator";
import PersonalInfoStep, { PersonalInfoData } from "./PersonalInfoStep";
import ActivityStep, { ActivityData } from "./ActivityStep";
import ExerciseStep, { ExerciseData } from "./ExerciseStep";
import GoalStep, { GoalData } from "./GoalStep";

const steps = [
  {
    id: 1,
    title: "اطلاعات پایه",
    description: "مشخصات بدنی",
  },
  {
    id: 2,
    title: "فعالیت",
    description: "تحرک روزانه",
  },
  {
    id: 3,
    title: "ورزش",
    description: "فعالیت هفتگی",
  },
  {
    id: 4,
    title: "هدف",
    description: "هدف شما",
  },
];

export interface AssessmentData
  extends PersonalInfoData, ActivityData, ExerciseData, GoalData {}

const initialData: AssessmentData = {
  gender: "",
  age: 25,
  height: 175,
  weight: 70,

  activityLevel: "",

  exerciseHours: 0,
  exerciseType: [],

  goal: "",
};

export default function AssessmentForm() {
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<AssessmentData>(initialData);
  const [error, setError] = useState("");

  const updateData = (values: Partial<AssessmentData>) => {
    setData((previous) => ({
      ...previous,
      ...values,
    }));

    setError("");
  };

  const validateStep = () => {
    if (currentStep === 1) {
      if (!data.gender) {
        setError("لطفاً جنسیت خود را انتخاب کنید.");
        return false;
      }

      if (!data.age || data.age < 15) {
        setError("لطفاً سن خود را به‌درستی وارد کنید.");
        return false;
      }

      if (!data.height || data.height < 120) {
        setError("لطفاً قد خود را به‌درستی انتخاب کنید.");
        return false;
      }

      if (!data.weight || data.weight < 35) {
        setError("لطفاً وزن خود را به‌درستی انتخاب کنید.");
        return false;
      }
    }

    if (currentStep === 2) {
      if (!data.activityLevel) {
        setError("لطفاً میزان فعالیت روزانه خود را انتخاب کنید.");
        return false;
      }
    }

    if (currentStep === 3) {
      if (!data.exerciseType || data.exerciseType.length === 0) {
        setError("لطفاً حداقل یک نوع فعالیت ورزشی را انتخاب کنید.");
        return false;
      }
    }

    if (currentStep === 4) {
      if (!data.goal) {
        setError("لطفاً هدف خود را انتخاب کنید.");
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (!validateStep()) {
      return;
    }

    if (currentStep < steps.length) {
      setCurrentStep((previous) => previous + 1);
      setError("");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    handleSubmit();
  };

  const handleBack = () => {
    if (currentStep === 1) {
      return;
    }

    setCurrentStep((previous) => previous - 1);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = () => {
    if (!validateStep()) {
      return;
    }

    sessionStorage.setItem("fitmetric-assessment", JSON.stringify(data));

    router.push("/result");
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-8 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-medium text-primary-light">
          <ShieldCheck size={14} />
          ارزیابی شخصی
        </div>

        <h1 className="text-3xl font-black sm:text-4xl">
          وضعیت بدنی خودت را بررسی کن
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
          فقط چند سؤال کوتاه؛ بعد یک نمای کلی از وضعیت بدنی، فعالیت و محدوده وزن
          مناسب خودت دریافت می‌کنی.
        </p>
      </div>

      <Card variant="glass" padding="md" className="mb-5">
        <StepIndicator currentStep={currentStep} steps={steps} />
      </Card>

      <div className="mb-5 px-1">
        <div className="mb-2 flex items-center justify-between text-[11px]">
          <span className="text-muted">
            مرحله {currentStep} از {steps.length}
          </span>

          <span className="font-bold text-primary-light">
            {Math.round((currentStep / steps.length) * 100)}٪
          </span>
        </div>

        <Progress value={currentStep} max={steps.length} size="sm" />
      </div>

      <Card variant="default" padding="lg" className="overflow-hidden">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <PersonalInfoStep
              key="personal-info"
              data={{
                gender: data.gender,
                age: data.age,
                height: data.height,
                weight: data.weight,
              }}
              onChange={updateData}
            />
          )}

          {currentStep === 2 && (
            <ActivityStep
              key="activity"
              data={{
                activityLevel: data.activityLevel,
              }}
              onChange={updateData}
            />
          )}

          {currentStep === 3 && (
            <ExerciseStep
              key="exercise"
              data={{
                exerciseHours: data.exerciseHours,
                exerciseType: data.exerciseType,
              }}
              onChange={updateData}
            />
          )}

          {currentStep === 4 && (
            <GoalStep
              key="goal"
              data={{
                goal: data.goal,
              }}
              onChange={updateData}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
                y: -5,
              }}
              animate={{
                opacity: 1,
                height: "auto",
                y: 0,
              }}
              exit={{
                opacity: 0,
                height: 0,
                y: -5,
              }}
              className="mt-6 overflow-hidden"
            >
              <div className="rounded-2xl border border-rose-400/10 bg-rose-400/5 px-4 py-3 text-xs font-medium text-rose-300">
                {error}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/6 pt-6">
          <Button
            type="button"
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 1}
            className={currentStep === 1 ? "invisible" : ""}
          >
            <ArrowRight size={17} />
            بازگشت
          </Button>

          <Button type="button" size="lg" onClick={handleNext}>
            {currentStep === steps.length ? (
              <>
                مشاهده نتیجه
                <Check size={17} />
              </>
            ) : (
              <>
                مرحله بعد
                <ArrowLeft size={17} />
              </>
            )}
          </Button>
        </div>
      </Card>

      <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-muted">
        <ShieldCheck size={13} />
        اطلاعات این ارزیابی در مرورگر شما نگهداری می‌شود.
      </div>
    </div>
  );
}
