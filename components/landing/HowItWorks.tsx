"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ClipboardList, FileCheck2, LineChart } from "lucide-react";

const steps = [
  {
    number: "۰۱",
    icon: ClipboardList,
    title: "اطلاعاتت رو وارد کن",
    description: "قد، وزن، سن و اطلاعات پایه خودت رو وارد می‌کنی.",
  },
  {
    number: "۰۲",
    icon: LineChart,
    title: "چند سؤال کوتاه",
    description: "درباره میزان تحرک و ورزش هفتگی ازت چند سؤال ساده می‌پرسیم.",
  },
  {
    number: "۰۳",
    icon: FileCheck2,
    title: "نتیجه رو ببین",
    description: "یک گزارش تصویری و شخصی‌سازی‌شده از وضعیتت دریافت می‌کنی.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      dir="rtl"
      className="border-y border-white/5 bg-white/1.5"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold text-primary-light">ساده و سریع</p>

          <h2 className="mt-3 text-3xl font-black">چطور کار می‌کند؟</h2>

          <p className="mt-4 text-sm leading-7 text-muted">
            در سه مرحله ساده، یک تصویر بهتر از وضعیت بدنی و سبک زندگی خودت به
            دست بیاور.
          </p>
        </div>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          <div className="absolute right-[16.66%] left-[16.66%] top-8 hidden h-px bg-linear-to-l from-transparent via-primary/30 to-transparent md:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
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
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="relative text-center"
              >
                <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-background text-primary-light shadow-xl shadow-primary/10">
                  <Icon size={22} />
                </div>

                <div className="mt-5 text-[10px] font-black tracking-widest text-primary-light">
                  {step.number}
                </div>

                <h3 className="mt-2 text-base font-black">{step.title}</h3>

                <p className="mx-auto mt-3 max-w-xs text-xs leading-7 text-muted">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.97,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mx-auto mt-16 max-w-xl rounded-3xl border border-primary/10 bg-primary/[0.04] p-6 text-center"
        >
          <p className="text-sm font-bold">آماده‌ای شروع کنی؟</p>

          <a
            href="/assessment"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs font-black text-white transition-all hover:-translate-y-0.5"
          >
            شروع ارزیابی
            <ArrowLeft size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
