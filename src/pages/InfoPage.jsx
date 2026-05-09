import { ShieldCheck, Sparkles, HelpCircle } from "lucide-react";
import { createInternalLink, LinkRenderer } from "../utils/links.jsx";

const CONTENT = {
  "/features": {
    eyebrow: "Features",
    title: "Everything needed for a focused resume workflow",
    body: "The app combines role guidance, editable templates, live preview, PDF export, imported layouts, and ATS scoring in one lightweight builder.",
    icon: Sparkles,
    points: ["Role-based resume prompts", "Live template previews", "ATS score breakdown", "Local draft saving", "Importable JSON template layouts"],
  },
  "/faq": {
    eyebrow: "FAQ",
    title: "Common questions",
    body: "Short answers for people using the builder for real applications.",
    icon: HelpCircle,
    points: ["Your draft is saved locally in this browser.", "Imported templates preserve your resume data.", "The ATS score is a practical estimate, not a hiring guarantee.", "PDF export uses the selected template."],
  },
  "/privacy": {
    eyebrow: "Privacy",
    title: "Privacy-first local drafting",
    body: "This project is designed around local resume editing. Draft data is stored in browser local storage so the builder can restore your work.",
    icon: ShieldCheck,
    points: ["No account is required in this local app.", "Resume drafts stay in your browser storage.", "Clearing site data removes saved drafts.", "Do not paste sensitive data into shared machines."],
  },
  "/terms": {
    eyebrow: "Terms",
    title: "Use the builder responsibly",
    body: "The resume builder provides formatting, writing, and ATS-readiness tools. You are responsible for the accuracy of your resume content.",
    icon: ShieldCheck,
    points: ["Do not misrepresent employment, education, or skills.", "ATS scores are guidance only.", "Review every exported PDF before applying.", "Use templates as a starting point, not a substitute for honest content."],
  },
};

export default function InfoPage({ path }) {
  const page = CONTENT[path] || CONTENT["/features"];
  const Icon = page.icon;

  return (
    <main className="page-enter min-h-[calc(100vh-65px)] px-4 py-10 sm:px-6 lg:py-14">
      <section className="content-rise mx-auto max-w-4xl">
        <div className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-6 sm:p-8">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-accent-text)]">
            <Icon size={19} />
          </div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-accent-text)]">{page.eyebrow}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--app-text)] sm:text-4xl">{page.title}</h1>
          <p className="mt-3 text-sm leading-6 text-[var(--app-text-muted)] sm:text-base">{page.body}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {page.points.map(point => (
              <p key={point} className="rounded-lg border border-[var(--app-border-soft)] bg-[var(--app-surface)] p-4 text-sm leading-6 text-[var(--app-text-muted)]">
                {point}
              </p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkRenderer
              link={createInternalLink("Open resume builder", "/")}
              className="inline-flex rounded-lg border border-[var(--app-border)] px-4 py-2 text-sm font-semibold text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
