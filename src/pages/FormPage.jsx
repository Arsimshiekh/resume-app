import { useCallback, useDeferredValue, useEffect, useMemo } from "react";
import { ArrowLeft, Eye, Redo2, Undo2 } from "lucide-react";
import FormField from "../components/FormField";
import WizardProgress from "../components/WizardProgress";
import { FORM_FIELDS } from "../constants";
import { getTemplateComponent } from "../templates";

export default function FormPage({
  role,
  currentStep = 4,
  template = "classic",
  importedTemplates = [],
  formData,
  setFormData,
  linkModes,
  onToggleLinkMode,
  bulletStyles,
  onBulletStyleChange,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onNext,
  onBack,
}) {
  const ResumeComp = useMemo(() => getTemplateComponent(template, importedTemplates), [template, importedTemplates]);
  const deferredPreviewData = useDeferredValue(formData);
  const completedFields = useMemo(
    () => FORM_FIELDS.filter(field => String(formData[field.key] || "").trim()).length,
    [formData]
  );
  const canPreview = Boolean(formData.name?.trim() && formData.title?.trim());

  const handleChange = useCallback((key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  }, [setFormData]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const isModifierPressed = event.ctrlKey || event.metaKey;
      if (!isModifierPressed) return;

      const key = event.key.toLowerCase();
      if (key === "z" && event.shiftKey && canRedo) {
        event.preventDefault();
        onRedo();
      } else if (key === "z" && canUndo) {
        event.preventDefault();
        onUndo();
      } else if (key === "y" && canRedo) {
        event.preventDefault();
        onRedo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canRedo, canUndo, onRedo, onUndo]);

  return (
    <main className="page-enter relative min-h-[calc(100vh-65px)] bg-[var(--app-bg)] pb-20 lg:pb-0">
      <header className="surface-shadow border-b border-[var(--app-border-soft)] bg-[var(--app-surface)] px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <WizardProgress currentStep={currentStep} />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-accent-text)]">
              Step 4 of 4 {role ? `- ${formatRole(role)}` : ""}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--app-text)]">Fill your resume details</h1>
            <p className="mt-1 text-sm text-[var(--app-text-muted)]">
              {completedFields} of {FORM_FIELDS.length} sections started. Only name and title are required; every other section is optional.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2 text-sm font-medium text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)] disabled:opacity-45"
            >
              <Undo2 size={15} />
              Undo
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title="Redo (Ctrl+Y or Ctrl+Shift+Z)"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2 text-sm font-medium text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)] disabled:opacity-45"
            >
              <Redo2 size={15} />
              Redo
            </button>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3.5 py-2 text-sm font-medium text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            >
              <ArrowLeft size={15} />
              Template
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!canPreview}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--app-accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)] disabled:opacity-50"
            >
              <Eye size={15} />
              Preview Resume
            </button>
          </div>
          </div>
        </div>
      </header>

      <div className="px-4 pt-3 sm:px-6 lg:hidden">
        <button
          type="button"
          onClick={onNext}
          disabled={!canPreview}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--app-accent)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)] disabled:opacity-50"
        >
          <Eye size={16} />
          Preview
        </button>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)]">
        <section className="content-rise stable-scroll-section border-b border-[var(--app-border-soft)] p-4 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="space-y-5">
            {FORM_FIELDS.map(field => (
              <FormField
                key={field.key}
                field={field}
                value={formData[field.key] || ""}
                onChange={handleChange}
                linkMode={linkModes?.[field.key] !== false}
                onToggleLinkMode={onToggleLinkMode}
                bulletStyle={bulletStyles?.[field.key]}
                onBulletStyleChange={onBulletStyleChange}
              />
            ))}
          </div>
        </section>

        <aside className="content-rise stable-scroll-section p-4 sm:p-6 lg:sticky lg:top-[76px] lg:self-start">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--app-text-faint)]">Live Preview</p>
              <p className="mt-1 text-sm text-[var(--app-text-muted)]">Updates as you type.</p>
            </div>
            <span className="rounded-full border border-[var(--app-border)] px-2.5 py-1 text-xs text-[var(--app-text-muted)]">
              {template}
            </span>
          </div>

          <div className="stable-preview-shell elevated-surface overflow-hidden rounded-lg border border-[var(--app-border-soft)] bg-white">
            <div style={{ transform: "scale(0.62)", transformOrigin: "top left", width: "calc(100% / 0.62)", pointerEvents: "none" }}>
              <ResumeComp data={deferredPreviewData} />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function formatRole(role) {
  return role
    .split("-")
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
