import {
    getBMIResult,
    type BMIResult,
} from "./bmi";

import type {
    Gender,
    ActivityLevel,
    ExerciseType,
    Goal,
} from "@/types/assessment";

export type {
    Gender,
    ActivityLevel,
    ExerciseType,
    Goal,
} from "@/types/assessment";

export interface CalculationInput {
    gender: Gender;
    age: number;
    height: number;
    weight: number;
    activityLevel: ActivityLevel;
    exerciseHours: number;
    exerciseType: ExerciseType[];
    goal: Goal;
}

export interface WeightRange {
    min: number;
    max: number;
}

export interface CalculationResult {
    bmi: BMIResult;
    weightRange: WeightRange;
    idealWeight: number;
    bmr: number;
    tdee: number;
    recommendedCalories: number;
    fitnessScore: number;
}

const ACTIVITY_FACTORS: Record<
    ActivityLevel,
    number
> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
};

export function calculateHealthyWeightRange(
    height: number,
): WeightRange {
    const heightInMeters = height / 100;

    const min =
        18.5 *
        heightInMeters *
        heightInMeters;

    const max =
        24.9 *
        heightInMeters *
        heightInMeters;

    return {
        min: Number(min.toFixed(1)),
        max: Number(max.toFixed(1)),
    };
}

export function calculateIdealWeight(
    height: number,
): number {
    const heightInMeters = height / 100;

    const ideal =
        22 *
        heightInMeters *
        heightInMeters;

    return Number(ideal.toFixed(1));
}

export function calculateBMR(
    gender: Gender,
    weight: number,
    height: number,
    age: number,
): number {
    const base =
        10 * weight +
        6.25 * height -
        5 * age;

    if (gender === "male") {
        return Math.round(base + 5);
    }

    return Math.round(base - 161);
}

export function calculateTDEE(
    bmr: number,
    activityLevel: ActivityLevel,
): number {
    return Math.round(
        bmr *
        ACTIVITY_FACTORS[activityLevel],
    );
}

export function calculateRecommendedCalories(
    tdee: number,
    goal: Goal,
): number {
    switch (goal) {
        case "lose":
            return Math.round(tdee - 300);

        case "gain":
            return Math.round(tdee + 250);

        case "maintain":
            return tdee;

        default:
            return tdee;
    }
}

export function calculateFitnessScore(
    activityLevel: ActivityLevel,
    exerciseHours: number,
    bmi: number,
): number {
    const activityScores: Record<
        ActivityLevel,
        number
    > = {
        sedentary: 15,
        light: 30,
        moderate: 45,
        active: 50,
        very_active: 50,
    };

    let score =
        activityScores[activityLevel];

    const exerciseScore = Math.min(
        exerciseHours * 3,
        30,
    );

    score += exerciseScore;

    if (bmi >= 18.5 && bmi < 25) {
        score += 20;
    } else if (
        bmi >= 17 &&
        bmi < 27
    ) {
        score += 12;
    } else {
        score += 6;
    }

    return Math.min(
        Math.max(Math.round(score), 0),
        100,
    );
}

export function calculateAll(
    input: CalculationInput,
): CalculationResult {
    const bmi = getBMIResult(
        input.weight,
        input.height,
    );

    const weightRange =
        calculateHealthyWeightRange(
            input.height,
        );

    const idealWeight =
        calculateIdealWeight(
            input.height,
        );

    const bmr = calculateBMR(
        input.gender,
        input.weight,
        input.height,
        input.age,
    );

    const tdee = calculateTDEE(
        bmr,
        input.activityLevel,
    );

    const recommendedCalories =
        calculateRecommendedCalories(
            tdee,
            input.goal,
        );

    const fitnessScore =
        calculateFitnessScore(
            input.activityLevel,
            input.exerciseHours,
            bmi.value,
        );

    return {
        bmi,
        weightRange,
        idealWeight,
        bmr,
        tdee,
        recommendedCalories,
        fitnessScore,
    };
}