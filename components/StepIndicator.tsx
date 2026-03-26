import { Check } from "lucide-react";

type Step = {
  label: string;
  number: number;
};

type StepIndicatorProps = {
  steps: Step[];
  currentStep: number;
};
/**
 * StepIndicator
 *
 * Displays the current progress in the booking flow.
 * Highlights active and completed steps.
 */
const StepIndicator = ({ steps, currentStep }: StepIndicatorProps) => {
  return (
    <nav aria-label="Booking progress" className="w-full">
      <ol className="flex items-center justify-center gap-3 sm:gap-6">
        {steps.map((step, index) => {
          const isActive = step.number === currentStep;
          const isCompleted = step.number < currentStep;

          return (
            <li key={step.number} className="flex items-center gap-3 sm:gap-6">
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition ${
                    isActive
                      ? "bg-teal-700 text-white shadow-md"
                      : isCompleted
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                  aria-current={isActive ? "step" : undefined}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : step.number}
                </span>

                <span
                  className={`hidden text-sm font-medium sm:block ${
                    isActive
                      ? "text-gray-900"
                      : isCompleted
                      ? "text-gray-700"
                      : "text-gray-600"
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`h-px w-10 sm:w-16 ${
                    isCompleted ? "bg-green-600" : "bg-gray-300"
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default StepIndicator;
