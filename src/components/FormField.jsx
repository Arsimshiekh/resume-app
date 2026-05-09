import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AlignLeft, Award, Briefcase, Building2, FileText, FolderOpen, GraduationCap, Link, MapPin, Phone, Plus, Trash2, User, Zap } from "lucide-react";
import { getFieldIssue } from "../utils/resumeData";

const ICON_MAP = {
  User,
  Briefcase,
  Phone,
  MapPin,
  Link,
  AlignLeft,
  Zap,
  Building2,
  GraduationCap,
  FolderOpen,
  Award,
};

const LINK_TOGGLE_FIELDS = new Set(["linkedin", "github", "portfolio"]);
const BULLET_SYMBOL_PRESETS = ["◦", "–", "►", "★"];

function FormField({ field, value, onChange, linkMode = true, onToggleLinkMode, bulletStyle, onBulletStyleChange }) {
  const Icon = ICON_MAP[field.icon];
  const id = `resume-field-${field.key}`;
  const supportsLinkToggle = LINK_TOGGLE_FIELDS.has(field.key);
  const issue = getFieldIssue(field, value, linkMode);
  const fieldClass = "w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] px-3.5 py-2.5 text-sm text-[var(--app-text)] placeholder-[var(--app-placeholder)] transition-colors focus:border-[var(--app-focus)] focus:bg-[var(--app-panel-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-[var(--app-text-muted)]">
          {Icon && <Icon size={14} className="text-[var(--app-accent-text)]" aria-hidden="true" />}
          {field.label}
          <span className="text-[var(--app-text-faint)]">{field.required ? "(required)" : "(optional)"}</span>
        </label>
        {supportsLinkToggle && <LinkModeToggle fieldKey={field.key} linkMode={linkMode} onToggleLinkMode={onToggleLinkMode} />}
      </div>

      {field.bulletList ? (
        <BulletListEditor
          field={field}
          value={value}
          onChange={onChange}
          fieldClass={fieldClass}
          bulletStyle={bulletStyle}
          onBulletStyleChange={onBulletStyleChange}
        />
      ) : field.multiline ? (
        <AutoGrowTextarea
          id={id}
          value={value}
          onChange={event => onChange(field.key, event.target.value)}
          placeholder={field.placeholder}
          rows={field.key === "experience" ? 7 : 4}
          maxLength={4000}
          aria-invalid={issue ? "true" : "false"}
          aria-describedby={issue ? `${id}-issue` : undefined}
          className={`${fieldClass} resize-none overflow-hidden leading-6`}
        />
      ) : (
        <input
          id={id}
          type={supportsLinkToggle && !linkMode ? "text" : field.type || "text"}
          value={value}
          onChange={event => onChange(field.key, event.target.value)}
          placeholder={field.placeholder}
          maxLength={field.type === "url" ? 600 : 4000}
          aria-invalid={issue ? "true" : "false"}
          aria-describedby={issue ? `${id}-issue` : undefined}
          className={fieldClass}
        />
      )}
      {issue && (
        <p id={`${id}-issue`} className="text-xs text-red-300">
          {issue}
        </p>
      )}
      {field.help && (
        <div className="flex flex-wrap gap-2">
          {field.help.map(item => (
            <span
              key={item}
              className="rounded-full border border-[var(--app-border-soft)] px-2 py-0.5 text-[11px] text-[var(--app-text-faint)]"
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function AutoGrowTextarea({ value, className, ...props }) {
  const textareaRef = useRef(null);

  useLayoutEffect(() => {
    const node = textareaRef.current;
    if (!node) return;

    node.style.height = "auto";
    node.style.height = `${node.scrollHeight}px`;
  }, [value]);

  return <textarea ref={textareaRef} value={value} className={className} {...props} />;
}

function LinkModeToggle({ fieldKey, linkMode, onToggleLinkMode }) {
  return (
    <div className="inline-flex items-center rounded-md border border-[var(--app-border)] bg-[var(--app-panel)] p-1">
      <button
        type="button"
        onClick={() => !linkMode && onToggleLinkMode?.(fieldKey)}
        aria-pressed={linkMode}
        className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]
          ${linkMode ? "bg-[var(--app-accent-soft)] text-[var(--app-accent-text)]" : "text-[var(--app-text-muted)] hover:text-[var(--app-text)]"}`}
      >
        <Link size={12} />
        Link
      </button>
      <button
        type="button"
        onClick={() => linkMode && onToggleLinkMode?.(fieldKey)}
        aria-pressed={!linkMode}
        className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]
          ${!linkMode ? "bg-[var(--app-accent-soft)] text-[var(--app-accent-text)]" : "text-[var(--app-text-muted)] hover:text-[var(--app-text)]"}`}
      >
        <FileText size={12} />
        Text
      </button>
    </div>
  );
}

function BulletListEditor({ field, value, onChange, fieldClass, bulletStyle, onBulletStyleChange }) {
  const [draftBullets, setDraftBullets] = useState(() => parseBullets(value));
  const id = `resume-field-${field.key}`;
  const serializedValue = serializeBullets(draftBullets);
  const sectionStyle = useMemo(() => ({
    mode: bulletStyle?.mode === "custom" ? "custom" : "default",
    symbol: String(bulletStyle?.symbol || "•").trim() || "•",
  }), [bulletStyle?.mode, bulletStyle?.symbol]);

  useEffect(() => {
    const nextBullets = parseBullets(value);
    if (serializeBullets(nextBullets) !== serializedValue) {
      setDraftBullets(nextBullets);
    }
  }, [serializedValue, value]);

  const updateBullets = (nextBullets) => {
    setDraftBullets(nextBullets);
    onChange(field.key, serializeBullets(nextBullets));
  };

  const setBullet = (index, nextValue) => {
    const nextBullets = [...draftBullets];
    nextBullets[index] = nextValue;
    updateBullets(nextBullets);
  };

  const addBullet = () => {
    const nextBullets = [...draftBullets, ""];
    updateBullets(nextBullets);
  };

  const removeBullet = (index) => {
    updateBullets(draftBullets.filter((_, itemIndex) => itemIndex !== index));
  };

  const visibleBullets = draftBullets.length ? draftBullets : [""];

  return (
    <div className="space-y-2">
      {visibleBullets.map((bullet, index) => (
        <div key={`${field.key}-${index}`} className="flex items-center gap-2">
          <span className="sr-only">Bullet symbol</span>
          <span className="flex h-9 w-7 shrink-0 items-center justify-center text-sm font-semibold text-[var(--app-accent-text)]">
            {sectionStyle.mode === "custom" ? sectionStyle.symbol : "•"}
          </span>
          <input
            id={index === 0 ? id : undefined}
            type="text"
            value={bullet}
            onChange={event => setBullet(index, event.target.value)}
            placeholder={index === 0 ? field.placeholder?.split("\n")[0] || "Add bullet point" : "Add another bullet point"}
            maxLength={600}
            className={fieldClass}
          />
          <button
            type="button"
            onClick={() => removeBullet(index)}
            disabled={!bullet && visibleBullets.length === 1}
            aria-label={`Remove ${field.label} bullet ${index + 1}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--app-border)] text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)] disabled:opacity-35"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={addBullet}
        className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2 text-xs font-semibold text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-panel)] hover:text-[var(--app-text)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
      >
        <Plus size={14} />
        Add bullet
      </button>
      <div className="rounded-lg border border-[var(--app-border-soft)] bg-[var(--app-panel)] p-3">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--app-text-faint)]">Bullet style</p>
        <div className="mb-3 inline-flex rounded-md border border-[var(--app-border)] bg-[var(--app-surface)] p-1">
          <button
            type="button"
            onClick={() => onBulletStyleChange?.(field.key, { mode: "default", symbol: "•" })}
            className={`rounded px-2.5 py-1 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]
              ${sectionStyle.mode === "default" ? "bg-[var(--app-accent-soft)] text-[var(--app-accent-text)]" : "text-[var(--app-text-muted)] hover:text-[var(--app-text)]"}`}
          >
            Default (•)
          </button>
          <button
            type="button"
            onClick={() => onBulletStyleChange?.(field.key, { mode: "custom", symbol: sectionStyle.symbol || "◦" })}
            className={`rounded px-2.5 py-1 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]
              ${sectionStyle.mode === "custom" ? "bg-[var(--app-accent-soft)] text-[var(--app-accent-text)]" : "text-[var(--app-text-muted)] hover:text-[var(--app-text)]"}`}
          >
            Custom
          </button>
        </div>
        {sectionStyle.mode === "custom" && (
          <div className="flex flex-wrap items-center gap-2">
            {BULLET_SYMBOL_PRESETS.map(symbol => (
              <button
                key={`${field.key}-${symbol}`}
                type="button"
                onClick={() => onBulletStyleChange?.(field.key, { mode: "custom", symbol })}
                className={`flex h-8 min-w-8 items-center justify-center rounded-md border px-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]
                  ${sectionStyle.symbol === symbol ? "border-[var(--app-focus)] bg-[var(--app-accent-soft)] text-[var(--app-accent-text)]" : "border-[var(--app-border)] text-[var(--app-text-muted)] hover:text-[var(--app-text)]"}`}
              >
                {symbol}
              </button>
            ))}
            <input
              type="text"
              value={sectionStyle.symbol}
              onChange={event => onBulletStyleChange?.(field.key, { mode: "custom", symbol: event.target.value.slice(0, 2) })}
              placeholder="Custom"
              maxLength={2}
              className="h-8 w-20 rounded-md border border-[var(--app-border)] bg-[var(--app-panel-strong)] px-2 text-xs text-[var(--app-text)] placeholder-[var(--app-placeholder)] focus:border-[var(--app-focus)] focus:outline-none focus:ring-2 focus:ring-[var(--app-focus)]"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function parseBullets(value) {
  return String(value || "")
    .split("\n")
    .map(line => line.replace(/^\s*[-*]\s*/, "").trim())
    .filter(Boolean);
}

function serializeBullets(bullets) {
  return bullets
    .map(item => item.trim())
    .filter(Boolean)
    .map(item => `- ${item}`)
    .join("\n");
}

export default memo(FormField);
