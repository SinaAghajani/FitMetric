"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface ResultHeaderProps {
  name?: string;
}

export default function ResultHeader({ name }: ResultHeaderProps) {
  return (
    <motion.header
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      className="mb-8"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary-light">
          <Sparkles size={20} />
        </div>

        <div>
          <p className="text-[10px] font-bold text-primary-light">
            تحلیل شخصی بدن
          </p>

          <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
            {name
              ? `${name}، نتیجه ارزیابی تو آماده است`
              : "نتیجه ارزیابی تو آماده است"}
          </h1>
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-xs leading-7 text-muted">
        بر اساس اطلاعاتی که وارد کردی، وضعیت BMI، محدوده وزن، سطح فعالیت و شاخص
        تناسب اندامت را بررسی کردیم.
      </p>
    </motion.header>
  );
}
