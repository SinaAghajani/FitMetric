"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Info, Lightbulb, TriangleAlert } from "lucide-react";

import type { Recommendation } from "@/lib/recommendations";

interface RecommendationCardProps {
  summary: string;
  recommendations: Recommendation[];
}

const icons = {
  positive: CheckCircle2,
  warning: TriangleAlert,
  info: Info,
};

const styles = {
  positive: {
    icon: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  warning: {
    icon: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  info: {
    icon: "text-sky-400",
    bg: "bg-sky-400/10",
  },
};

export default function RecommendationCard({
  summary,
  recommendations,
}: RecommendationCardProps) {
  const validRecommendations = recommendations.filter(
    (recommendation): recommendation is Recommendation =>
      Boolean(
        recommendation && recommendation.type && recommendation.type in icons,
      ),
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.4,
      }}
      className="rounded-3xl border border-white/6 bg-white/2.5 p-6 backdrop-blur-xl"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
          <Lightbulb size={18} />
        </div>

        <div>
          <h2 className="text-sm font-bold">پیشنهادهای شخصی شما</h2>

          <p className="mt-1 text-[10px] text-muted">بر اساس نتیجه ارزیابی</p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-primary/10 bg-primary/[0.04] p-4">
        <p className="text-xs leading-7 text-muted">{summary}</p>
      </div>

      <div className="mt-4 space-y-3">
        {validRecommendations.map((recommendation, index) => {
          const Icon = icons[recommendation.type];
          const style = styles[recommendation.type];

          return (
            <motion.div
              key={`${recommendation.title}-${index}`}
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.5 + index * 0.12,
              }}
              className="flex gap-3 rounded-2xl border border-white/5 bg-white/2 p-4"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.bg}`}
              >
                <Icon size={16} className={style.icon} />
              </div>

              <div>
                <h3 className="text-xs font-bold">{recommendation.title}</h3>

                <p className="mt-1.5 text-[10px] leading-6 text-muted">
                  {recommendation.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
