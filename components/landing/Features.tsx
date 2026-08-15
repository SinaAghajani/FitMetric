"use client";

import { motion } from "framer-motion";
import { Activity, Brain, Scale, Sparkles } from "lucide-react";

const features = [
  {
    icon: Scale,
    title: "محاسبه دقیق BMI",
    description:
      "با استفاده از قد و وزن شما، شاخص توده بدنی محاسبه و وضعیت آن مشخص می‌شود.",
  },
  {
    icon: Activity,
    title: "بررسی سبک زندگی",
    description:
      "میزان تحرک روزانه و ساعت ورزش هفتگی شما در ارزیابی نهایی در نظر گرفته می‌شود.",
  },
  {
    icon: Sparkles,
    title: "نتیجه شخصی‌سازی‌شده",
    description:
      "نتیجه فقط یک عدد نیست؛ اطلاعات شما به توصیه‌های قابل فهم و کاربردی تبدیل می‌شود.",
  },
];

export default function Features() {
  return (
    <section dir="rtl" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 15,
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
          }}
          className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold text-primary-light"
        >
          <Brain size={14} />
          بیشتر از یک محاسبه ساده
        </motion.div>

        <motion.h2
          initial={{
            opacity: 0,
            y: 15,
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
            delay: 0.1,
          }}
          className="mt-5 text-3xl font-black"
        >
          یک تصویر کامل‌تر از وضعیتت داشته باش
        </motion.h2>

        <motion.p
          initial={{
            opacity: 0,
            y: 15,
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
            delay: 0.2,
          }}
          className="mt-4 text-sm leading-7 text-muted"
        >
          برای یک ارزیابی بهتر، فقط به عدد روی ترازو نگاه نمی‌کنیم.
        </motion.p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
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
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -6,
              }}
              className="group rounded-3xl border border-white/6 bg-white/2.5 p-6 transition-all duration-300 hover:border-primary/20 hover:bg-white/4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary-light transition-transform duration-300 group-hover:scale-110">
                <Icon size={21} />
              </div>

              <h3 className="mt-6 text-base font-black">{feature.title}</h3>

              <p className="mt-3 text-xs leading-7 text-muted">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
