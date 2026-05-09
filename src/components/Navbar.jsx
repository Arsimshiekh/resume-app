import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { createInternalLink, LinkRenderer } from "../utils/links.jsx";

const NAV_LINKS = [
  createInternalLink("Home", "/"),
  createInternalLink("Resume Builder", "/form"),
  createInternalLink("Templates", "/template"),
  createInternalLink("ATS Analysis", "/ats-analysis"),
  createInternalLink("FAQ", "/faq"),
  createInternalLink("About", "/about"),
];

export default function Navbar({ theme, onToggleTheme }) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[var(--app-border-soft)] bg-[var(--app-surface)]/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <LinkRenderer
          link={createInternalLink("Resume Generator", "/")}
          className="flex min-w-0 items-center gap-3 rounded-md text-left focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)]">
            <FileText size={17} className="text-[var(--app-accent-text)]" />
          </span>
          <span className="truncate text-base font-semibold tracking-tight text-[var(--app-text)] sm:text-lg">
            Resume Generator
          </span>
        </LinkRenderer>

        <div className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map(link => {
            const active = location.pathname === link.url;
            return (
              <LinkRenderer
                key={link.label}
                link={link}
                className={`rounded-md px-2.5 py-2 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]
                  ${active ? "bg-[var(--app-accent-soft)] text-[var(--app-accent-text)]" : "text-[var(--app-text-muted)] hover:bg-[var(--app-panel)] hover:text-[var(--app-text)]"}`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--app-border)] text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(current => !current)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--app-border)] text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)] xl:hidden"
          >
            {isOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="mx-auto mt-3 grid max-w-7xl gap-1 border-t border-[var(--app-border-soft)] pt-3 xl:hidden">
          {NAV_LINKS.map(link => (
            <LinkRenderer
              key={link.label}
              link={link}
              onClick={() => setIsOpen(false)}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]
                ${location.pathname === link.url ? "bg-[var(--app-accent-soft)] text-[var(--app-accent-text)]" : "text-[var(--app-text-muted)] hover:bg-[var(--app-panel)] hover:text-[var(--app-text)]"}`}
            />
          ))}
        </div>
      )}
    </nav>
  );
}
