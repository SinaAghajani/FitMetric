"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Check,
  Dumbbell,
  HeartPulse,
  Sparkles,
  Target,
} from "lucide-react";
import BodyOverview from "@/components/home/BodyOverview";
import { calculateAll, type CalculationInput } from "@/lib/calculations";
import Navbar from "@/components/layout/Navbar";

interface StoredAssessment extends CalculationInput {
  name?: string;
}

const stats = [
  {
    icon: Activity,
    value: "BMI",
    label: "شاخص توده بدنی",
  },
  {
    icon: Dumbbell,
    value: "فعالیت",
    label: "میزان تحرک روزانه",
  },
  {
    icon: Target,
    value: "هدف",
    label: "هدف تناسب اندام",
  },
];

const features = [
  {
    icon: BarChart3,
    title: "تحلیل وضعیت بدنی",
    description:
      "قد، وزن و اطلاعات فعالیت شما بررسی می‌شود تا تصویر واضح‌تری از وضعیت بدنی‌تان داشته باشید.",
  },
  {
    icon: Dumbbell,
    title: "بررسی فعالیت",
    description:
      "میزان تحرک روزانه و مقدار ورزش هفتگی شما در ارزیابی نهایی در نظر گرفته می‌شود.",
  },
  {
    icon: HeartPulse,
    title: "نتیجه شخصی‌سازی‌شده",
    description:
      "نتیجه ارزیابی بر اساس اطلاعاتی که وارد می‌کنید، به زبان ساده برای شما نمایش داده می‌شود.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

function getBmiMessage(status: string) {
  switch (status) {
    case "underweight":
      return {
        title: "BMI پایین‌تر از محدوده معمول",
        description:
          "بهتر است وضعیت تغذیه و وزن خود را با دقت بیشتری بررسی کنید.",
      };

    case "normal":
      return {
        title: "ارزیابی تکمیل شد",
        description: "وضعیت شما در محدوده مناسب است.",
      };

    case "overweight":
      return {
        title: "BMI بالاتر از محدوده معمول",
        description:
          "افزایش فعالیت بدنی و اصلاح تدریجی عادات غذایی می‌تواند مفید باشد.",
      };

    case "obesity":
      return {
        title: "BMI در محدوده چاقی",
        description: "بهتر است برای برنامه‌ریزی ایمن‌تر با متخصص مشورت کنید.",
      };

    default:
      return {
        title: "ارزیابی تکمیل شد",
        description: "نتیجه ارزیابی شما آماده است.",
      };
  }
}

export default function HomePage() {
  const [bmiMessage, setBmiMessage] = useState({
    title: "ارزیابی خود را شروع کنید",
    description:
      "پس از تکمیل ارزیابی، وضعیت واقعی شما در این بخش نمایش داده می‌شود.",
  });

  useEffect(() => {
    const loadBmiMessage = () => {
      const stored = sessionStorage.getItem("fitmetric-assessment");

      if (!stored) {
        setBmiMessage({
          title: "ارزیابی خود را شروع کنید",
          description:
            "پس از تکمیل ارزیابی، وضعیت واقعی شما در این بخش نمایش داده می‌شود.",
        });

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

        setBmiMessage(getBmiMessage(result.bmi.status));
      } catch {
        setBmiMessage({
          title: "ارزیابی خود را شروع کنید",
          description:
            "پس از تکمیل ارزیابی، وضعیت واقعی شما در این بخش نمایش داده می‌شود.",
        });
      }
    };

    loadBmiMessage();

    const handleFocus = () => loadBmiMessage();

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />

      <section
        id="overview"
        className="relative min-h-screen px-5 pb-20 pt-36 sm:px-8 lg:px-12"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />

        <div className="pointer-events-none absolute right-[10%] top-28 h-72 w-72 rounded-full bg-primary/10 blur-[120px] animate-soft-pulse" />

        <div className="pointer-events-none absolute bottom-20 left-[10%] h-64 w-64 rounded-full bg-violet-500/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-2xl"
            >
              <motion.div
                variants={itemVariants}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-medium text-primary-light"
              >
                <Sparkles size={14} />

                <span>یک قدم تا شناخت بهتر بدنت</span>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-4xl font-black leading-[1.35] tracking-tight sm:text-5xl lg:text-6xl"
              >
                بدنت را بهتر بشناس،
                <br />
                <span className="bg-linear-to-l from-violet-800 via-primary-light to-primary bg-clip-text text-transparent">
                  هوشمندانه‌تر حرکت‌کن.
                </span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg"
              >
                با وارد کردن قد، وزن و چند اطلاعات ساده درباره میزان فعالیت و
                ورزش خود، یک نمای کلی و قابل فهم از وضعیت بدنی‌تان دریافت کنید.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  href="/assessment"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-primary px-7 text-sm font-bold text-white! shadow-xl shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30"
                >
                  <span>شروع ارزیابی</span>

                  <ArrowLeft
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                  />
                </Link>

                <Link
                  href="#how-it-works"
                  className="inline-flex h-14 items-center justify-center rounded-2xl border border-white/8 bg-white-0.025 px-7 text-sm font-bold text-foreground transition-all duration-300 hover:bg-white/5"
                >
                  چطور کار می‌کند؟
                </Link>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="mt-12 grid max-w-xl grid-cols-3 gap-2 sm:gap-4"
              >
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/6 bg-white/2 p-3 sm:p-4"
                    >
                      <Icon size={17} className="mb-3 text-primary-light" />

                      <div className="text-sm font-bold text-foreground sm:text-base">
                        {stat.value}
                      </div>

                      <div className="mt-1 text-[10px] leading-5 text-muted sm:text-xs">
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                x: -40,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 1,
                delay: 0.25,
              }}
              className="relative mx-auto w-full max-w-xl"
            >
              <div className="absolute inset-10 rounded-full bg-primary/20 blur-[90px]" />

              <BodyOverview />

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.5,
                  delay: 1.3,
                }}
                className="animate-float absolute -bottom-5 -left-3 hidden rounded-2xl border border-black/10 bg-white/95 p-3 text-foreground shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#18181b]/95 dark:text-white sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    <Check size={17} />
                  </div>

                  <div>
                    <div className="text-xs font-bold text-zinc-900 dark:text-white">
                      {bmiMessage.title}
                    </div>

                    <div className="mt-0.5 text-[10px] leading-5 text-zinc-600 dark:text-zinc-300">
                      {bmiMessage.description}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="relative border-t border-white/5 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/2.5 px-4 py-2 text-xs text-muted">
              <Sparkles size={13} className="text-primary-light" />
              ساده، سریع و شخصی
            </div>

            <h2 className="text-3xl font-black sm:text-4xl">
              فقط چند سؤال تا شناخت بهتر
            </h2>

            <p className="mt-5 leading-8 text-muted">
              اطلاعات پایه، میزان فعالیت و هدف خود را وارد کنید و نتیجه را در یک
              داشبورد ساده و قابل فهم ببینید.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    margin: "-100px",
                  }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  className="group rounded-3xl border border-white/6 bg-white/2 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:bg-primary/[0.035]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary-light transition-transform duration-500 group-hover:scale-110">
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">{feature.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="bmi" className="relative px-5 pb-28 pt-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-4xl border border-primary/10 bg-primary/[0.035] p-8 sm:p-12">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />

            <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-sm font-bold text-primary-light">
                  <Activity size={17} />
                  شاخص توده بدنی
                </div>

                <h2 className="mt-4 text-2xl font-black sm:text-3xl">
                  BMI فقط یک عدد نیست؛
                  <br />
                  شروعی برای شناخت بهتر وضعیت بدنی است.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
                  در این ارزیابی، BMI در کنار اطلاعات مربوط به فعالیت روزانه و
                  ورزش هفتگی شما بررسی می‌شود تا نتیجه کاربردی‌تر و قابل فهم‌تری
                  دریافت کنید.
                </p>
              </div>

              <Link
                href="/assessment"
                className="group flex shrink-0 items-center gap-3 rounded-2xl bg-primary px-6 py-4 text-sm font-bold text-white! shadow-xl shadow-primary/20 transition-all duration-300 hover:-translate-y-1"
              >
                شروع ارزیابی
                <ArrowLeft
                  size={17}
                  className="transition-transform group-hover:-translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
