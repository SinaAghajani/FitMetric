export type BMIStatus =
    | "underweight"
    | "normal"
    | "overweight"
    | "obesity";

export interface BMIResult {
    value: number;
    status: BMIStatus;
    label: string;
    description: string;
}

export function calculateBMI(
    weight: number,
    height: number,
): number {
    if (weight <= 0 || height <= 0) {
        return 0;
    }

    const heightInMeters = height / 100;

    return weight / (heightInMeters * heightInMeters);
}

export function getBMIStatus(
    bmi: number,
): BMIStatus {
    if (bmi < 18.5) {
        return "underweight";
    }

    if (bmi < 25) {
        return "normal";
    }

    if (bmi < 30) {
        return "overweight";
    }

    return "obesity";
}

export function getBMILabel(
    status: BMIStatus,
): string {
    const labels: Record<BMIStatus, string> = {
        underweight: "کمبود وزن",
        normal: "وزن مناسب",
        overweight: "اضافه‌وزن",
        obesity: "چاقی",
    };

    return labels[status];
}

export function getBMIDescription(
    status: BMIStatus,
): string {
    const descriptions: Record<BMIStatus, string> = {
        underweight:
            "وزن شما پایین‌تر از محدوده معمول BMI قرار دارد.",
        normal:
            "BMI شما در محدوده معمول قرار دارد.",
        overweight:
            "BMI شما بالاتر از محدوده معمول قرار دارد.",
        obesity:
            "BMI شما در محدوده چاقی قرار دارد.",
    };

    return descriptions[status];
}

export function getBMIResult(
    weight: number,
    height: number,
): BMIResult {
    const value = calculateBMI(weight, height);

    const status = getBMIStatus(value);

    return {
        value: Number(value.toFixed(1)),
        status,
        label: getBMILabel(status),
        description: getBMIDescription(status),
    };
}