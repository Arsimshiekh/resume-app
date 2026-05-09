import { AlertCircle, ArrowRight, BarChart3, CheckCircle2, FileText, Gauge, Lightbulb, Search } from "lucide-react";
import { useDeferredValue, useMemo } from "react";
import { calculateAtsScore } from "../utils/atsScore";
import { createInternalLink, LinkRenderer } from "../utils/links.jsx";

const SCORE_ROWS = [
  ["formattingScore", "Formatting", "Clear sections, contact links, bullets, and parseable structure."],
  ["keywordScore", "Keywords", "Role terms, tools, action verbs, and job-description language."],
  ["readabilityScore", "Readability", "Concise phrasing, scan-friendly bullets, and recruiter-friendly length."],
  ["skillsRelevanceScore", "Skills relevance", "Specific skills that match common role and tool expectations."],
];

export default function AtsAnalysisPage({ formData }) {
  const deferredFormData = useDeferredValue(formData);
  const score = useMemo(() => calculateAtsScore(deferredFormData), [deferredFormData]);
  const hasResume = Boolean(Object.values(formData || {}).some(value => String(value || "").trim()));

  return (
    <main className="page-enter min-h-[calc(100vh-65px)] px-4 py-10 sm:px-6 lg:py-14">
      <section className="content-rise mx-auto max-w-7xl">
        <div className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-accent-text)]">ATS Analysis</p>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--app-text)] sm:text-4xl">Check how ready your resume is for applicant tracking systems</h1>
            <p className="mt-3 text-sm leading-6 text-[var(--app-text-muted)] sm:text-base">
              This analysis reviews structure, keyword coverage, readability, and skill relevance from your current resume draft.
            </p>
          </div>
          <div className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--app-text)]">Final ATS Score</p>
                <p className="mt-1 text-xs leading-5 text-[var(--app-text-muted)]">A practical estimate based on the resume content in this app.</p>
              </div>
              <ScoreRing value={score.finalScore} />
            </div>
          </div>
        </div>

        {!hasResume && (
          <div className="mb-6 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-6 text-[var(--app-text-muted)]">
            Add resume details first for a meaningful ATS score. Empty drafts score low because the analyzer has no content to evaluate.
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
          <section className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[var(--app-text)]">
              <BarChart3 size={16} className="text-[var(--app-accent-text)]" />
              Score breakdown
            </div>
            <div className="grid gap-4">
              {SCORE_ROWS.map(([key, label, desc]) => (
                <ScoreBar key={key} label={label} desc={desc} value={score[key]} />
              ))}
            </div>
          </section>

          <aside className="grid gap-4">
            <MetricCard icon={FileText} label="Words scanned" value={score.wordCount} />
            <MetricCard icon={CheckCircle2} label="Bullet points" value={score.bulletCount} />
            <MetricCard icon={Gauge} label="Impact metrics" value={score.metricCount} />
            <MetricCard icon={Search} label="Core sections" value={`${score.completedSections}/4`} />
          </aside>
        </div>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--app-text)]">
              <Lightbulb size={16} className="text-[var(--app-accent-text)]" />
              Recommended improvements
            </div>
            <div className="space-y-3">
              {(score.tips.length ? score.tips : ["Your resume has the core ATS basics covered. Tailor keywords for each job posting before applying."]).map(tip => (
                <p key={tip} className="flex gap-3 text-sm leading-6 text-[var(--app-text-muted)]">
                  <AlertCircle size={15} className="mt-1 shrink-0 text-[var(--app-accent-text)]" />
                  {tip}
                </p>
              ))}
            </div>
          </div>
          <div className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
            <p className="text-sm font-semibold text-[var(--app-text)]">Learn how ATS scanning works</p>
            <p className="mt-2 text-sm leading-6 text-[var(--app-text-muted)]">
              New to ATS? The guide explains keywords, parsing, formatting mistakes, and practical ways to improve your score.
            </p>
            <LinkRenderer
              link={createInternalLink("Open ATS guide", "/how-ats-works")}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--app-accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            >
              Open ATS guide
              <ArrowRight size={15} />
            </LinkRenderer>
          </div>
        </section>
      </section>
    </main>
  );
}

function ScoreRing({ value }) {
  const background = `conic-gradient(var(--app-accent) ${value * 3.6}deg, var(--app-border-soft) 0deg)`;
  return (
    <div className="grid h-24 w-24 place-items-center rounded-full" style={{ background }}>
      <div className="grid h-20 w-20 place-items-center rounded-full bg-[var(--app-surface)]">
        <span className="text-2xl font-semibold text-[var(--app-text)]">{value}</span>
      </div>
    </div>
  );
}

function ScoreBar({ label, desc, value }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[var(--app-text)]">{label}</p>
          <p className="mt-1 text-xs leading-5 text-[var(--app-text-muted)]">{desc}</p>
        </div>
        <span className="text-sm font-semibold text-[var(--app-text)]">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--app-border-soft)]">
        <div className="h-full rounded-full bg-[var(--app-accent)]" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value }) {
  return (
    <div className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--app-text-faint)]">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-[var(--app-text)]">{value}</p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-accent-text)]">
          <Icon size={18} />
        </span>
      </div>
    </div>
  );
}
