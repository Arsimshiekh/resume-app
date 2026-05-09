import { ArrowLeft } from "lucide-react";
import WizardProgress from "../components/WizardProgress";
import { CAREER_FIELDS } from "../constants";

export default function CareerFieldPage({ onSelect, onBack }) {
  return (
    <main className="page-enter min-h-[calc(100vh-65px)] px-4 py-10 sm:px-6 lg:py-14">
      <section className="content-rise mx-auto max-w-6xl">
        <WizardProgress currentStep={2} />
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-accent-text)]">Step 2 of 4</p>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--app-text)] sm:text-4xl">Select your career field</h1>
            <p className="mt-3 text-sm leading-6 text-[var(--app-text-muted)]">
              Pick the closest field so the builder can keep examples and structure relevant.
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2 text-sm font-medium text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
          >
            <ArrowLeft size={15} />
            Back
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAREER_FIELDS.map(field => (
            <button
              key={field.id}
              type="button"
              onClick={() => onSelect(field.id)}
              className="interactive-surface min-h-40 rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5 text-left hover:border-[var(--app-focus)] hover:bg-[var(--app-panel-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            >
              <span className="block text-sm font-semibold text-[var(--app-text)]">{field.label}</span>
              <span className="mt-3 block text-sm leading-6 text-[var(--app-text-muted)]">{field.desc}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
