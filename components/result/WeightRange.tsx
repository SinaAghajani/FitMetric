"use client";

import WeightRangeChart from "@/components/charts/WeightRangeChart";

interface WeightRangeProps {
  currentWeight: number;
  minWeight: number;
  maxWeight: number;
}

export default function WeightRange({
  currentWeight,
  minWeight,
  maxWeight,
}: WeightRangeProps) {
  return (
    <div
      dir="rtl"
      className="rounded-3xl border border-white/6 bg-white/2.5 p-6"
    >
      <WeightRangeChart
        currentWeight={currentWeight}
        minWeight={minWeight}
        maxWeight={maxWeight}
      />
    </div>
  );
}
