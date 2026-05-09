import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CheckCircle, Download, FileText, Lightbulb, Loader2 } from "lucide-react";
import { getTemplateComponent } from "../templates";
import { downloadAsPDF } from "../utils/download";

const TIPS = [
  "Use PDF format for applications so formatting stays consistent.",
  "Keep early-career resumes to one page where possible.",
  "Tailor your summary and skills for each job description.",
  "Add measurable outcomes, such as load time, revenue, cost, or user impact.",
];

export default function PreviewPage({ template = "classic", importedTemplates = [], formData, onBack }) {
  const resumeRef = useRef(null);
  const resetTimerRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const ResumeComp = getTemplateComponent(template, importedTemplates);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleDownload = async () => {
    setStatus("loading");
    setError("");
    try {
      await downloadAsPDF(resumeRef.current, formData.name || "resume");
      setStatus("done");
      resetTimerRef.current = window.setTimeout(() => setStatus("idle"), 2500);
    } catch (err) {
      setError(err.message || "Download failed. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <main className="page-enter min-h-[calc(100vh-65px)]">
      <header className="surface-shadow border-b border-[var(--app-border-soft)] bg-[var(--app-surface)] px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] text-[var(--app-accent-text)]">
              <FileText size={18} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-accent-text)]">Step 4 of 4</p>
              <h1 className="text-2xl font-semibold tracking-tight text-[var(--app-text)]">Preview and download</h1>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3.5 py-2 text-sm font-medium text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            >
              <ArrowLeft size={15} />
              Edit
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={status === "loading"}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--app-accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)] disabled:opacity-60"
            >
              {status === "loading" ? <Loader2 size={15} className="animate-spin" /> : status === "done" ? <CheckCircle size={15} /> : <Download size={15} />}
              {status === "loading" ? "Preparing PDF" : status === "done" ? "Downloaded" : "Download PDF"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,780px)_minmax(280px,1fr)]">
        <section className="stable-scroll-section">
          <div className="mb-4 min-h-[52px]">
            {error && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            )}
          </div>
          <div ref={resumeRef} className="elevated-surface overflow-hidden rounded-lg bg-white">
            <ResumeComp data={formData} />
          </div>
        </section>

        <aside className="surface-shadow h-fit rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--app-text)]">
            <Lightbulb size={16} className="text-[var(--app-accent-text)]" />
            Resume checks
          </div>
          <div className="space-y-3">
            {TIPS.map(tip => (
              <p key={tip} className="text-sm leading-6 text-[var(--app-text-muted)]">
                {tip}
              </p>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}
