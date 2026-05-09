import { Check } from "lucide-react";
import { memo } from "react";
import { WIZARD_STEPS } from "../constants";

function WizardProgress({ currentStep }) {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-2" aria-label="Resume builder progress">
      {WIZARD_STEPS.map((step, index) => {
        const number = index + 1;
        const active = currentStep === number;
        const done = currentStep > number;

        return (
          <div key={step} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold
                ${active || done ? "bg-[var(--app-accent)] text-white" : "border border-[var(--app-border)] text-[var(--app-text-faint)]"}`}
            >
              {done ? <Check size={13} /> : number}
            </span>
            <span className={`text-xs font-medium ${active ? "text-[var(--app-text)]" : "text-[var(--app-text-muted)]"}`}>
              {step}
            </span>
            {index < WIZARD_STEPS.length - 1 && <span className="hidden h-px w-8 bg-[var(--app-border)] sm:block" />}
          </div>
        );
      })}
    </div>
  );
}

export default memo(WizardProgress);
