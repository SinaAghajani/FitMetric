"use client";

import Link from "next/link";
import { Activity, ArrowLeft, HeartPulse, Sparkles } from "lucide-react";

const quickLinks = [
  { label: "خانه", href: "/" },
  { label: "ارزیابی بدنی", href: "/assessment" },
  { label: "نتیجه ارزیابی", href: "/result" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-theme">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-primary/8 blur-[120px]" />
        <div className="absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-violet-500/5 blur-[110px]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-md">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary-light transition-all duration-300 group-hover:scale-105 group-hover:bg-primary/15">
                <Activity size={21} />
              </div>

              <div>
                <div className="text-lg font-black tracking-tight">
                  FitMetric
                </div>
                <div className="text-[10px] text-muted">
                  شناخت بهتر، حرکت هوشمندانه‌تر
                </div>
              </div>
            </Link>

            <p className="mt-6 text-sm leading-8 text-muted">
              فیت‌متریک به شما کمک می‌کند با استفاده از اطلاعاتی ساده درباره قد،
              وزن، فعالیت و هدف خود، تصویر روشن‌تری از وضعیت بدنی‌تان داشته
              باشید.
            </p>

            <Link
              href="/assessment"
              className="group mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-xs font-bold text-white! shadow-lg shadow-primary/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20"
            >
              شروع ارزیابی
              <ArrowLeft
                size={15}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>
          </div>

          <div>
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
                <Sparkles size={15} />
              </div>
              <h3 className="text-sm font-bold">دسترسی سریع</h3>
            </div>

            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-2 text-xs text-muted transition-colors duration-300 hover:text-primary-light"
                >
                  <ArrowLeft
                    size={12}
                    className="translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                <HeartPulse size={15} />
              </div>
              <h3 className="text-sm font-bold">درباره ارزیابی</h3>
            </div>

            <p className="text-xs leading-7 text-muted">
              نتایج FitMetric برای آگاهی و شناخت بهتر طراحی شده‌اند و جایگزین
              تشخیص یا توصیه تخصصی پزشکی نیستند.
            </p>

            <div className="mt-5 rounded-2xl border border-theme bg-(--card)/60 p-4 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span className="text-[10px] text-muted">
                  سیستم ارزیابی فعال است
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="my-10 h-px bg-linear-to-l from-transparent via-(--border) to-transparent" />

        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-right">
          <div className="text-[10px] text-muted">
            © {new Date().getFullYear()} FitMetric. تمامی حقوق محفوظ است.
          </div>

          <div className="flex flex-col items-center gap-2 sm:items-end">
            <div className="flex items-center gap-2 text-[10px] text-muted">
              <span>طراحی و توسعه توسط</span>
              <span className="font-bold text-primary-light">سینا آقاجانی</span>
            </div>

            <span className="text-[10px] text-muted">
              شناخت بهتر و حرکت هوشمندانه‌تر
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
