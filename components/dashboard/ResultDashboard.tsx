"use client";

import { motion } from "framer-motion";

import type { CalculationInput, CalculationResult } from "@/lib/calculations";

import { generateRecommendations } from "@/lib/recommendations";

import ResultHeader from "./ResultHeader";
import BMICard from "./BMICard";
import WeightCard from "./WeightCard";
import ActivityCard from "./ActivityCard";
import CalorieCard from "./CalorieCard";
import RecommendationCard from "./RecommendationCard";
import StatsGrid from "./StatsGrid";
import FitnessScore from "@/components/charts/FitnessScore";
import WeightRangeChart from "@/components/charts/WeightRangeChart";

interface ResultDashboardProps {
  input: CalculationInput;
  result: CalculationResult;
  name?: string;
}

export default function ResultDashboard({
  input,
  result,
  name,
}: ResultDashboardProps) {
  const recommendations = generateRecommendations(
    result.bmi,
    input.activityLevel,
    input.goal,
    input.weight,
    result.weightRange,
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <ResultHeader name={name} />

      <div className="space-y-4">
        <StatsGrid
          height={input.height}
          weight={input.weight}
          fitnessScore={result.fitnessScore}
          exerciseHours={input.exerciseHours}
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <BMICard bmi={result.bmi} />

          <WeightCard
            currentWeight={input.weight}
            idealWeight={result.idealWeight}
            minWeight={result.weightRange.min}
            maxWeight={result.weightRange.max}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <motion.div
            initial={{
              opacity: 0,
              y: 24,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.15,
            }}
            className="rounded-3xl border border-white/6 bg-white/2.5 p-6 backdrop-blur-xl"
          >
            <WeightRangeChart
              currentWeight={input.weight}
              minWeight={result.weightRange.min}
              maxWeight={result.weightRange.max}
            />
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 24,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.25,
            }}
            className="rounded-3xl border border-white/6 bg-white/2.5 p-6 backdrop-blur-xl"
          >
            <FitnessScore score={result.fitnessScore} />
          </motion.div>
        </div>

        <ActivityCard
          activityLevel={input.activityLevel}
          exerciseHours={input.exerciseHours}
        />

        <CalorieCard
          bmr={result.bmr}
          tdee={result.tdee}
          recommendedCalories={result.recommendedCalories}
        />

        <RecommendationCard
          summary={recommendations.summary}
          recommendations={recommendations.recommendations}
        />
      </div>

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1,
        }}
        className="mt-8 rounded-2xl border border-white/5 bg-white/2 p-4 text-center"
      >
        <p className="text-[10px] leading-6 text-muted">
          این نتایج تقریبی هستند و جایگزین ارزیابی پزشکی یا برنامه تخصصی تغذیه و
          ورزش نیستند.
        </p>
      </motion.div>
    </main>
  );
}
