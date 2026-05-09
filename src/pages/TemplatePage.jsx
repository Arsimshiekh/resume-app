import { useRef, useState } from "react";
import { ArrowLeft, Check, Upload } from "lucide-react";
import WizardProgress from "../components/WizardProgress";
import { TEMPLATES } from "../constants";
import { getTemplateComponent } from "../templates";
import { parseTemplateImport } from "../utils/importedTemplates";

const SAMPLE = {
  name: "Alex Johnson",
  title: "Software Engineer",
  phone: "+1 234 567 8900",
  location: "New York, USA",
  summary: "Product-minded engineer with experience building reliable web applications and clear user workflows.",
  skills: "React, Node.js, TypeScript, Python, AWS, Docker",
  experience: "Acme Studio | Senior Engineer | 2021-Present\n- Built reusable React systems used across multiple product teams.\n- Improved page load performance by 35% through code splitting and bundle cleanup.",
  education: "MIT | BS Computer Science | 2019",
  projects: "Portfolio Platform | React + Node.js\nInternal analytics dashboard with accessible charts.",
};

export default function TemplatePage({ currentStep = 3, selectedTemplate, importedTemplates = [], onImportTemplate, onSelect, onBack }) {
  const inputRef = useRef(null);
  const [importError, setImportError] = useState("");
  const allTemplates = [...TEMPLATES, ...importedTemplates];

  const handleImport = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const template = parseTemplateImport(await file.text());
      onImportTemplate(template);
      onSelect(template.id);
      setImportError("");
    } catch (error) {
      setImportError(error.message || "Could not import this template JSON.");
    } finally {
      event.target.value = "";
    }
  };

  return (
    <main className="page-enter min-h-[calc(100vh-65px)] px-4 py-10 sm:px-6 lg:py-14">
      <section className="content-rise mx-auto max-w-7xl">
        <WizardProgress currentStep={currentStep} />
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-accent-text)]">
              Step 3 of 4
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--app-text)] sm:text-4xl">
              Select a resume template
            </h1>
            <p className="mt-3 text-sm leading-6 text-[var(--app-text-muted)]">
              Pick a layout that matches the role and amount of content you have.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <input ref={inputRef} type="file" accept="application/json,.json" onChange={handleImport} className="sr-only" />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2 text-sm font-medium text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            >
              <Upload size={15} />
              Import JSON
            </button>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2 text-sm font-medium text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            >
              <ArrowLeft size={15} />
              Back
            </button>
          </div>
        </div>

        <div className="mb-6 rounded-lg border border-[var(--app-border-soft)] bg-[var(--app-panel)] p-4 text-sm leading-6 text-[var(--app-text-muted)]">
          Import custom templates as JSON with fields like <span className="font-medium text-[var(--app-text)]">name</span>, <span className="font-medium text-[var(--app-text)]">layout</span>, <span className="font-medium text-[var(--app-text)]">accent</span>, and <span className="font-medium text-[var(--app-text)]">sections</span>. Your resume content stays unchanged when switching layouts.
          {importError && <p className="mt-2 text-red-300">{importError}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {allTemplates.map((template) => {
            const ResumeComp = getTemplateComponent(template.id, importedTemplates);
            const selected = selectedTemplate === template.id;

            return (
              <button
                key={template.id}
                type="button"
                onClick={() => onSelect(template.id)}
                className={`interactive-surface overflow-hidden rounded-lg border bg-[var(--app-panel)] text-left hover:bg-[var(--app-panel-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]
                  ${selected ? "border-[var(--app-focus)]" : "border-[var(--app-border)]"}`}
              >
                <div className="relative h-52 overflow-hidden bg-white">
                  <div style={{ transform: "scale(0.38)", transformOrigin: "top left", width: "calc(100% / 0.38)", pointerEvents: "none", userSelect: "none" }}>
                    <ResumeComp data={SAMPLE} />
                  </div>
                  {selected && (
                    <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--app-accent)] text-white">
                      <Check size={15} />
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h2 className="text-sm font-semibold text-[var(--app-text)]">{template.name}</h2>
                    <span className="rounded-full border border-[var(--app-border)] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[var(--app-text-faint)]">
                      {template.tag}
                    </span>
                  </div>
                  <p className="text-xs leading-5 text-[var(--app-text-muted)]">{template.desc}</p>
                  <span className="mt-4 block h-1 w-9 rounded-full" style={{ background: template.accent }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
