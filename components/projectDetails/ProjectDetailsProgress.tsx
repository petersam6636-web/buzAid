import {
  PROJECT_STEPS,
} from "./projectDetails.types";

interface Props {
  currentStep: number;
}

export default function ProjectDetailsProgress({
  currentStep,
}: Props) {
  const step = PROJECT_STEPS[currentStep];

  const percentage = Math.round(
    ((currentStep + 1) / PROJECT_STEPS.length) * 100
  );

  return (
    <div className="mx-auto w-full max-w-md">

      {/* Step number and progress */}
      <div className="flex items-center justify-between gap-4">

        <span className="text-[11px] font-medium text-slate-400">
          Step {currentStep + 1} of {PROJECT_STEPS.length}
        </span>

        <div className="flex items-center gap-2">

          <div className="h-[4px] w-12 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">

            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{
                width: `${percentage}%`,
              }}
            />

          </div>

          <span className="text-[10px] font-semibold text-blue-600">
            {percentage}%
          </span>

        </div>

      </div>

      {/* Centered heading */}
      <div className="mt-4 text-center">

        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          {step.title}
        </h2>

        <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
          {step.description}
        </p>

      </div>

    </div>
  );
}