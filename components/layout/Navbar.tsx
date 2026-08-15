"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Activity, ChevronDown, Moon, Sparkles } from "lucide-react";

import Button from "@/components/ui/Button";
import { useTheme } from "@/components/ui/ThemeProvider";

const navItems = [
  {
    title: "نمای کلی",
    href: "#overview",
  },
  {
    title: "چطور کار می‌کند؟",
    href: "#how-it-works",
  },
  {
    title: "درباره BMI",
    href: "#bmi",
  },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-white/[0.07] bg-(--nav-bg) px-4 shadow-2xl shadow-black/10 backdrop-blur-xl transition-colors duration-500 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-primary text-white shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-105">
            <Activity size={21} strokeWidth={2.5} className="relative z-10" />

            <div className="absolute inset-0 bg-linear-to-br from-white/20 to-transparent" />
          </div>

          <div className="hidden sm:block">
            <div className="text-sm font-extrabold tracking-tight text-foreground">
              فیت‌متریک
            </div>

            <div className="text-[10px] text-muted">وضعیت بدنی شما</div>
          </div>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition-all duration-300 hover:bg-white/5 hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? theme === "dark"
                  ? "فعال کردن حالت شب"
                  : "فعال کردن حالت تاریک"
                : "تغییر حالت نمایش"
            }
            className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/6 bg-white/3 text-muted transition-all duration-300 hover:border-primary/30 hover:bg-primary/10 hover:text-foreground"
          >
            <div
              className={`absolute inset-0 rounded-xl bg-primary/10 transition-all duration-500 ${
                mounted && theme === "night"
                  ? "scale-100 opacity-100"
                  : "scale-50 opacity-0"
              }`}
            />

            <div className="relative z-10">
              {mounted ? (
                theme === "dark" ? (
                  <Moon
                    size={18}
                    className="transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110"
                  />
                ) : (
                  <Sparkles
                    size={18}
                    className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                  />
                )
              ) : (
                <Moon size={18} />
              )}
            </div>
          </button>

          <Button href="/assessment" size="sm">
            <span>شروع ارزیابی</span>

            <ChevronDown size={15} className="rotate-90" />
          </Button>
        </div>
      </nav>
    </header>
  );
}
