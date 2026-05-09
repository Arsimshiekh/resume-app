import { Box, Code2, Download, FileText, Layers, Palette, Route, ShieldCheck, Zap } from "lucide-react";
import { RESUME_GUIDES } from "../constants";

const STACK = [
  {
    icon: Code2,
    title: "React 18",
    subtitle: "Component UI",
    desc: "React powers the builder screens, form state, and live preview updates.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS",
    subtitle: "Styling system",
    desc: "Tailwind keeps spacing, color, responsive layouts, and states close to the components.",
  },
  {
    icon: Route,
    title: "React Router",
    subtitle: "Navigation",
    desc: "Each builder step has a real route so the flow remains predictable.",
  },
  {
    icon: Box,
    title: "Vite",
    subtitle: "Build tool",
    desc: "Vite handles the development server and production bundle.",
  },
  {
    icon: Download,
    title: "PDF Export",
    subtitle: "html2canvas + jsPDF",
    desc: "The export libraries load only when a PDF is requested to keep the initial app lighter.",
  },
  {
    icon: Layers,
    title: "Templates",
    subtitle: "Resume layouts",
    desc: "Templates are presentational components that receive the same resume data shape.",
  },
];

const FLOW = [
  "Choose the closest role",
  "Select a template",
  "Write resume sections manually",
  "Review the live preview",
  "Download a PDF",
];

export default function AboutPage() {
  return (
    <main className="page-enter min-h-[calc(100vh-65px)] px-4 py-10 sm:px-6 lg:py-14">
      <section className="content-rise mx-auto max-w-6xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-accent-text)]">
            Product overview
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--app-text)] sm:text-4xl">
            How the resume builder works
          </h1>
          <p className="mt-3 text-sm leading-6 text-[var(--app-text-muted)] sm:text-base">
            A simple manual resume workflow built with React, reusable components, and lightweight route-based screens.
          </p>
        </div>

        <div className="surface-shadow mb-10 rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--app-text)]">
            <Zap size={16} className="text-[var(--app-accent-text)]" />
            Builder flow
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {FLOW.map((item, index) => (
              <div key={item} className="surface-shadow rounded-lg border border-[var(--app-border-soft)] bg-[var(--app-surface)] p-4">
                <div className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--app-accent)] text-xs font-semibold text-white">
                  {index + 1}
                </div>
                <p className="text-sm font-medium text-[var(--app-text)]">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-10 grid gap-4 md:grid-cols-2">
          {RESUME_GUIDES.map(guide => (
            <article key={guide.title} className="surface-shadow rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-accent-text)]">
                <ShieldCheck size={18} />
              </div>
              <h2 className="text-sm font-semibold text-[var(--app-text)]">{guide.title}</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--app-text-muted)]">{guide.body}</p>
            </article>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STACK.map(({ icon: Icon, title, subtitle, desc }) => (
            <article key={title} className="interactive-surface rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-accent-text)]">
                <Icon size={18} />
              </div>
              <div className="mb-1 flex items-center gap-2">
                <FileText size={14} className="text-[var(--app-text-faint)]" />
                <h2 className="text-sm font-semibold text-[var(--app-text)]">{title}</h2>
              </div>
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-[var(--app-text-faint)]">{subtitle}</p>
              <p className="text-sm leading-6 text-[var(--app-text-muted)]">{desc}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
