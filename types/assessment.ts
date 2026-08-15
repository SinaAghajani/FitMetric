export type Gender = "male" | "female";

export type ActivityLevel =
    | "sedentary"
    | "light"
    | "moderate"
    | "active"
    | "very_active";

export type ExerciseType =
    | "strength"
    | "cardio"
    | "team"
    | "flexibility"
    | "mixed";

export type Goal =
    | "lose"
    | "maintain"
    | "gain";

export interface AssessmentData {
    name?: string;
    age: number;
    gender: Gender | "";
    height: number;
    weight: number;
    activityLevel: ActivityLevel | "";
    exerciseHours: number;
    exerciseType: ExerciseType[];
    goal: Goal | "";
}

export interface AssessmentState {
    data: AssessmentData;
    result?: AssessmentResult;
}

export interface AssessmentResult {
    bmi: number;
    bmiCategory: string;
    idealWeight: number;
    weightRange: {
        min: number;
        max: number;
    };
    bmr: number;
    tdee: number;
    recommendedCalories: number;
    fitnessScore: number;
}