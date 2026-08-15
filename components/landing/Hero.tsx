"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Activity, Scale } from "lucide-react";

export default function Hero() {
  return (
    <section
      dir="rtl"
      className="relative min-h-[calc(100vh-5rem)] overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.15, 0.22, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[10%] top-[15%] h-72 w-72 rounded-full bg-primary/20 blur-[100px]"
        />

        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.08, 0.16, 0.08],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[10%] left-[5%] h-80 w-80 rounded-full bg-violet-500/10 blur-[110px]"
        />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8">
        {/* ================= TEXT ================= */}

        <motion.div
          initial={{
            opacity: 0,
            x: 40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold text-primary-light">
            <Sparkles size={14} />
            ارزیابی هوشمند تناسب اندام
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            بدنت رو بهتر بشناس،
            <span className="mt-2 block text-primary-light">
              مسیرت رو هوشمندانه بساز.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-8 text-muted sm:text-base">
            قد، وزن، میزان فعالیت و عادت‌های ورزشی خودت رو وارد کن و یک ارزیابی
            شخصی از BMI، محدوده وزن مناسب، فعالیت و نیاز انرژی روزانه‌ات دریافت
            کن.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/assessment"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-black text-white shadow-xl shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/30"
            >
              شروع ارزیابی
              <ArrowLeft
                size={17}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>

            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-2xl border border-theme bg-card-soft px-6 py-3.5 text-sm font-bold text-foreground transition-all duration-300 hover:bg-card-hover"
            >
              چطور کار می‌کند؟
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-xs text-muted">
              <Scale size={16} className="text-primary-light" />
              محاسبه BMI
            </div>

            <div className="flex items-center gap-2 text-xs text-muted">
              <Activity size={16} className="text-primary-light" />
              بررسی فعالیت
            </div>
          </div>
        </motion.div>

        {/* ================= RESULT PREVIEW ================= */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 30,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative rounded-4xl border border-theme bg-card-soft p-5 shadow-2xl backdrop-blur-xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-theme pb-4">
              <div>
                <p className="text-[10px] text-muted">نتیجه ارزیابی</p>

                <p className="mt-1 text-sm font-black text-foreground">
                  وضعیت فعلی شما
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
                <Sparkles size={16} />
              </div>
            </div>

            {/* BMI */}
            <div className="flex flex-col items-center py-8">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-10 border-primary/10">
                <div className="absolute inset-2 rounded-full border-8 border-primary/30 border-l-transparent border-b-transparent" />

                <div className="text-center">
                  <div className="text-4xl font-black text-primary-light">
                    —
                  </div>

                  <div className="mt-1 text-[10px] text-muted">BMI</div>
                </div>
              </div>

              <div className="mt-5 rounded-full border border-theme bg-card-hover px-4 py-2 text-xs font-bold text-muted">
                هنوز ارزیابی نشده
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-theme bg-card-hover p-4">
                <p className="text-[9px] text-muted">وزن فعلی</p>

                <p className="mt-2 text-lg font-black text-foreground">
                  —
                  <span className="mr-1 text-[9px] font-normal text-muted">
                    کیلو
                  </span>
                </p>
              </div>

              <div className="rounded-2xl border border-primary/10 bg-primary/5 p-4">
                <p className="text-[9px] text-muted">وزن پیشنهادی</p>

                <p className="mt-2 text-lg font-black text-primary-light">
                  —
                  <span className="mr-1 text-[9px] font-normal text-muted">
                    کیلو
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Floating Activity Card */}
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-5 top-10 hidden rounded-2xl border border-theme bg-card/95 p-4 shadow-xl backdrop-blur-xl sm:block"
          >
            <Activity size={18} className="text-primary-light" />

            <p className="mt-2 text-[9px] text-muted">فعالیت هفتگی</p>

            <p className="mt-1 text-sm font-black text-foreground">—</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
