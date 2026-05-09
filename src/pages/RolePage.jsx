import { ArrowRight, FileText } from "lucide-react";
import { useRef } from "react";
import { EXPERIENCE_LEVELS, HOMEPAGE_RESUME_EXAMPLES } from "../constants";

export default function RolePage({ onSelect, onLoadExample }) {
  const levelSectionRef = useRef(null);
  const examplesSectionRef = useRef(null);

  const scrollToLevels = () => {
    levelSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToExamples = () => {
    examplesSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="page-enter min-h-[calc(100vh-65px)] px-4 py-10 sm:px-6 lg:py-14">
      <section className="content-rise mx-auto w-full max-w-6xl">
        <div className="mb-10 rounded-xl border border-[var(--app-border)] bg-[var(--app-panel)] p-6 sm:p-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-accent-text)]">Resume Builder SaaS</p>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-[var(--app-text)] sm:text-5xl">
            Build ATS-Friendly Professional Resumes
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--app-text-muted)] sm:text-base">
            Create job-winning resumes in minutes
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={scrollToLevels}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--app-accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            >
              Start Building Resume
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={scrollToExamples}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-4 py-2 text-sm font-semibold text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel-strong)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            >
              View Examples
            </button>
          </div>
        </div>

        <section ref={levelSectionRef}>
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--app-text)]">Select Your Experience Level</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--app-text-muted)]">
              Choose the option that best matches where you are right now. This keeps the resume flow simple and relevant.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {EXPERIENCE_LEVELS.map(level => (
              <button
                key={level.id}
                type="button"
                onClick={() => onSelect(level.id)}
                className="interactive-surface min-h-40 rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5 text-left hover:border-[var(--app-focus)] hover:bg-[var(--app-panel-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
              >
                <span className="block text-base font-semibold text-[var(--app-text)]">{level.label}</span>
                <span className="mt-3 block text-sm leading-6 text-[var(--app-text-muted)]">{level.desc}</span>
              </button>
            ))}
          </div>
        </section>

        <section ref={examplesSectionRef} className="mt-10">
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--app-text)]">Example Resumes</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--app-text-muted)]">
              Pick an example to instantly load a structured resume draft and continue editing.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {HOMEPAGE_RESUME_EXAMPLES.map(example => (
              <button
                key={example.id}
                type="button"
                onClick={() => onLoadExample?.(example.id)}
                className="rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-4 text-left transition-colors hover:bg-[var(--app-panel-strong)] hover:border-[var(--app-focus)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[var(--app-text)]">{example.label}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-accent-text)]">
                    <FileText size={14} />
                  </span>
                </div>
                <p className="text-xs leading-5 text-[var(--app-text-muted)]">{example.data.title}</p>
                <p className="mt-1 max-h-10 overflow-hidden text-xs leading-5 text-[var(--app-text-faint)]">{example.data.summary}</p>
              </button>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
