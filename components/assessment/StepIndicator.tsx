"use client";

import { Check } from "lucide-react";

interface Step {
  id: number;
  title: string;
  description: string;
}

interface StepIndicatorProps {
  currentStep: number;
  steps: Step[];
}

export default function StepIndicator({
  currentStep,
  steps,
}: StepIndicatorProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-center">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;

          return (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`
                    flex h-10 w-10 items-center justify-center
                    rounded-full border
                    text-xs font-bold
                    transition-all duration-500
                    ${
                      isCompleted
                        ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                        : isCurrent
                          ? "border-primary bg-primary/10 text-primary-light shadow-lg shadow-primary/10"
                          : "border-white/8 bg-white/2.5 text-muted"
                    }
                  `}
                >
                  {isCompleted ? <Check size={16} strokeWidth={3} /> : step.id}
                </div>

                <div
                  className={`
                    mt-2 hidden text-center text-[10px] font-medium
                    transition-colors duration-300
                    sm:block
                    ${
                      isCurrent || isCompleted
                        ? "text-foreground"
                        : "text-muted"
                    }
                  `}
                >
                  {step.title}
                </div>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`
                    mx-2 h-px w-8
                    sm:mx-3 sm:w-12
                    md:w-20
                    transition-colors duration-500
                    ${currentStep > step.id ? "bg-primary" : "bg-white/8"}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 text-center sm:hidden">
        <p className="text-sm font-bold text-foreground">
          {steps[currentStep - 1]?.title}
        </p>

        <p className="mt-1 text-xs text-muted">
          {steps[currentStep - 1]?.description}
        </p>
      </div>
    </div>
  );
}
