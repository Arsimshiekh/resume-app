import { FileText } from "lucide-react";
import { createInternalLink, LinkRenderer } from "../utils/links.jsx";

const LINK_GROUPS = [
  {
    title: "Product",
    links: [
      createInternalLink("Resume Builder", "/"),
      createInternalLink("Templates", "/template"),
      createInternalLink("ATS Analysis", "/ats-analysis"),
      createInternalLink("Features", "/features"),
    ],
  },
  {
    title: "Learn",
    links: [
      createInternalLink("How ATS Works", "/how-ats-works"),
      createInternalLink("FAQ", "/faq"),
      createInternalLink("About", "/about"),
    ],
  },
  {
    title: "Legal",
    links: [
      createInternalLink("Privacy Policy", "/privacy"),
      createInternalLink("Terms", "/terms"),
    ],
  },
];

const footerLinkClass = "text-sm text-[var(--app-text-muted)] transition-colors hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--app-border-soft)] bg-[var(--app-surface)] px-4 py-10 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_2fr]">
        <div>
          <LinkRenderer link={createInternalLink("Resume Generator", "/")} className="inline-flex items-center gap-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)]">
              <FileText size={17} className="text-[var(--app-accent-text)]" />
            </span>
            <span className="text-base font-semibold tracking-tight text-[var(--app-text)]">Resume Generator</span>
          </LinkRenderer>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--app-text-muted)]">
            Build clean resumes, test ATS readiness, and export a polished PDF without losing control of your content.
          </p>
          
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LINK_GROUPS.map(group => (
            <div key={group.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--app-text-faint)]">{group.title}</h2>
              <div className="mt-3 grid gap-2">
                {group.links.map(link => (
                  <LinkRenderer key={link.label} link={link} className={footerLinkClass} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-[var(--app-border-soft)] pt-5 text-xs text-[var(--app-text-faint)]">
        (c) 2026 Resume Generator. Built for practical job applications.
      </div>
    </footer>
  );
}
