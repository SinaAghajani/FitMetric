import type { BMIStatus, BMIResult } from "./bmi";
import type { ActivityLevel, Goal } from "@/types/assessment";
import type { WeightRange } from "./calculations";

export interface Recommendation {
    title: string;
    description: string;
    type: "positive" | "warning" | "info";
}

export interface RecommendationResult {
    summary: string;
    recommendations: Recommendation[];
}

export function getBMISummary(bmi: BMIResult): string {
    switch (bmi.status) {
        case "underweight":
            return "وزن شما پایین‌تر از محدوده معمول قرار دارد. بهتر است روی تغذیه متعادل و دریافت انرژی کافی تمرکز کنید.";

        case "normal":
            return "BMI شما در محدوده معمول قرار دارد. حفظ فعالیت بدنی و سبک زندگی متعادل می‌تواند به حفظ این وضعیت کمک کند.";

        case "overweight":
            return "BMI شما کمی بالاتر از محدوده معمول است. افزایش فعالیت بدنی و اصلاح تدریجی عادات غذایی می‌تواند مفید باشد.";

        case "obesity":
            return "BMI شما در محدوده چاقی قرار دارد. بهتر است برای تنظیم یک برنامه ایمن و متناسب با شرایط خود با متخصص مشورت کنید.";

        default:
            return "وضعیت BMI شما محاسبه شده است. حفظ فعالیت بدنی و سبک زندگی متعادل می‌تواند به بهبود وضعیت بدنی کمک کند.";
    }
}

export function getActivityRecommendation(
    activityLevel: ActivityLevel,
): Recommendation {
    switch (activityLevel) {
        case "sedentary":
            return {
                title: "تحرک روزانه را بیشتر کن",
                description:
                    "اگر بیشتر روز را نشسته هستی، اضافه‌کردن پیاده‌روی‌های کوتاه و وقفه‌های حرکتی می‌تواند شروع خوبی باشد.",
                type: "warning",
            };

        case "light":
            return {
                title: "یک قدم بیشتر",
                description:
                    "سطح فعالیتت خوب است؛ می‌توانی به‌تدریج مدت یا شدت فعالیت هفتگی را افزایش دهی.",
                type: "info",
            };

        case "moderate":
            return {
                title: "سطح فعالیت خوبی داری",
                description:
                    "فعالیت روزانه‌ات در وضعیت مناسبی قرار دارد. استمرار مهم‌تر از افزایش شدید شدت تمرین است.",
                type: "positive",
            };

        case "active":
            return {
                title: "فعالیت بدنی خوبی داری",
                description:
                    "سطح فعالیتت بالاست. استمرار در تمرین و توجه به استراحت و تغذیه مناسب می‌تواند به پیشرفتت کمک کند.",
                type: "positive",
            };

        case "very_active":
            return {
                title: "سطح فعالیتت بسیار بالاست",
                description:
                    "فعالیت بدنی زیادی داری. در کنار تمرین، ریکاوری، خواب کافی و تغذیه مناسب را هم جدی بگیر.",
                type: "positive",
            };

        default:
            return {
                title: "فعالیت بدنی خود را حفظ کن",
                description:
                    "داشتن فعالیت بدنی منظم و افزایش تدریجی تحرک می‌تواند به بهبود وضعیت بدنی کمک کند.",
                type: "info",
            };
    }
}

export function getGoalRecommendation(goal: Goal): Recommendation {
    switch (goal) {
        case "lose":
            return {
                title: "روی کاهش تدریجی تمرکز کن",
                description:
                    "کاهش وزن پایدار معمولاً با تغییرات تدریجی در تغذیه، فعالیت و عادات روزمره بهتر قابل حفظ است.",
                type: "info",
            };

        case "maintain":
            return {
                title: "همین تعادل را حفظ کن",
                description:
                    "برای حفظ وزن، استمرار در فعالیت بدنی و عادات غذایی متعادل اهمیت زیادی دارد.",
                type: "positive",
            };

        case "gain":
            return {
                title: "روی افزایش وزن سالم تمرکز کن",
                description:
                    "برای افزایش وزن بهتر است افزایش دریافت انرژی در کنار تغذیه باکیفیت و تمرین مقاومتی انجام شود.",
                type: "info",
            };

        default:
            return {
                title: "سبک زندگی متعادل را ادامه بده",
                description:
                    "فعالیت بدنی منظم، تغذیه متعادل و خواب کافی پایه‌های مهم حفظ سلامت هستند.",
                type: "info",
            };
    }
}

export function getWeightRecommendation(
    bmiStatus: BMIStatus,
    currentWeight: number,
    range: WeightRange,
): Recommendation {
    if (bmiStatus === "underweight") {
        return {
            title: "وزن فعلی پایین‌تر از محدوده محاسبه‌شده است",
            description: `محدوده BMI سالم برای قد شما تقریباً ${range.min} تا ${range.max} کیلوگرم است.`,
            type: "warning",
        };
    }

    if (bmiStatus === "overweight" || bmiStatus === "obesity") {
        return {
            title: "محدوده هدف را تدریجی دنبال کن",
            description: `محدوده وزن متناظر با BMI معمول برای قد شما تقریباً ${range.min} تا ${range.max} کیلوگرم است.`,
            type: "info",
        };
    }

    return {
        title: "وزنت در محدوده محاسبه‌شده قرار دارد",
        description: `وزن فعلی ${currentWeight} کیلوگرم است و محدوده محاسبه‌شده برای قد شما ${range.min} تا ${range.max} کیلوگرم است.`,
        type: "positive",
    };
}

export function generateRecommendations(
    bmi: BMIResult,
    activityLevel: ActivityLevel,
    goal: Goal,
    currentWeight: number,
    weightRange: WeightRange,
): RecommendationResult {
    const recommendations: Recommendation[] = [
        getWeightRecommendation(
            bmi.status,
            currentWeight,
            weightRange,
        ),
        getActivityRecommendation(activityLevel),
        getGoalRecommendation(goal),
    ];

    return {
        summary: getBMISummary(bmi),
        recommendations,
    };
}