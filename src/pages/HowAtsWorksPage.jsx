import { CheckCircle2, FileSearch, HelpCircle, Lightbulb, ListChecks, ScanText, XCircle } from "lucide-react";

const STEPS = [
  ["Upload", "A company receives your resume through a job application form."],
  ["Parse", "The ATS extracts text, contact details, section headings, dates, skills, and experience."],
  ["Match", "The system compares your resume with role keywords, required skills, and screening rules."],
  ["Review", "Recruiters usually see a parsed profile plus the original document."],
];

const MISTAKES = [
  "Using image-only resumes or complex graphics for important text.",
  "Renaming common sections in unusual ways, such as calling experience a story archive.",
  "Listing skills that do not appear anywhere else in projects or experience.",
  "Applying with the same generic resume for every role.",
];

const MYTHS = [
  ["Myth", "ATS rejects every resume automatically.", "Reality", "Many systems rank, parse, or filter. Humans still review many applications."],
  ["Myth", "White hidden keywords help.", "Reality", "Hidden keyword stuffing is risky and can look dishonest."],
  ["Myth", "Only exact keywords matter.", "Reality", "Exact terms help, but clear achievements and relevant context matter too."],
];

export default function HowAtsWorksPage() {
  return (
    <main className="page-enter min-h-[calc(100vh-65px)] px-4 py-10 sm:px-6 lg:py-14">
      <section className="content-rise mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-accent-text)]">Beginner ATS Guide</p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--app-text)] sm:text-4xl">How ATS resume scanning works</h1>
          <p className="mt-3 text-sm leading-6 text-[var(--app-text-muted)] sm:text-base">
            Applicant tracking systems help employers organize applications. A good ATS resume is not fancy; it is clear, searchable, and easy to understand.
          </p>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-4">
          {STEPS.map(([title, body], index) => (
            <article key={title} className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-accent-text)]">
                {index === 0 ? <FileSearch size={18} /> : index === 1 ? <ScanText size={18} /> : index === 2 ? <ListChecks size={18} /> : <CheckCircle2 size={18} />}
              </div>
              <h2 className="text-sm font-semibold text-[var(--app-text)]">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--app-text-muted)]">{body}</p>
            </article>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <section className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--app-text)]">
              <Lightbulb size={16} className="text-[var(--app-accent-text)]" />
              How to improve your ATS score
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Use standard headings like Summary, Skills, Experience, Education, and Projects.",
                "Copy important role keywords honestly from the job description.",
                "Add measurable outcomes in bullets, such as percentages, users, money, time, or team size.",
                "Keep formatting simple and avoid placing key text inside images.",
                "Write skills as comma-separated terms so parsers can detect them.",
                "Tailor the summary and first few bullets for each job application.",
              ].map(item => (
                <p key={item} className="rounded-lg border border-[var(--app-border-soft)] bg-[var(--app-surface)] p-4 text-sm leading-6 text-[var(--app-text-muted)]">
                  {item}
                </p>
              ))}
            </div>
          </section>

          <section className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--app-text)]">
              <XCircle size={16} className="text-[var(--app-accent-text)]" />
              Common mistakes
            </div>
            <div className="space-y-3">
              {MISTAKES.map(item => (
                <p key={item} className="text-sm leading-6 text-[var(--app-text-muted)]">{item}</p>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {MYTHS.map(([mythLabel, myth, realityLabel, reality]) => (
            <article key={myth} className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--app-text)]">
                <HelpCircle size={16} className="text-[var(--app-accent-text)]" />
                ATS myth and fact
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--app-text-faint)]">{mythLabel}</p>
              <p className="mt-1 text-sm leading-6 text-[var(--app-text-muted)]">{myth}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[var(--app-text-faint)]">{realityLabel}</p>
              <p className="mt-1 text-sm leading-6 text-[var(--app-text-muted)]">{reality}</p>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
