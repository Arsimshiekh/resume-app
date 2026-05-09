const STORAGE_KEY = "resume-builder:imported-templates:v1";
const MAX_IMPORTED_TEMPLATES = 12;
const MAX_TEMPLATE_NAME = 48;
const ALLOWED_SECTIONS = new Set([
  "summary",
  "skills",
  "experience",
  "education",
  "projects",
  "achievements",
  "projectLinks",
  "certifications",
]);

const DEFAULT_SECTIONS = ["summary", "skills", "experience", "education", "projects", "achievements", "projectLinks", "certifications"];

export function loadImportedTemplates() {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.map(normalizeImportedTemplate).filter(Boolean).slice(0, MAX_IMPORTED_TEMPLATES);
  } catch {
    return [];
  }
}

export function saveImportedTemplates(templates) {
  if (typeof window === "undefined") return;

  try {
    const safe = Array.isArray(templates)
      ? templates.map(normalizeImportedTemplate).filter(Boolean).slice(0, MAX_IMPORTED_TEMPLATES)
      : [];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
  } catch {
    // Imported templates are an enhancement. Storage failures should not block resume editing.
  }
}

export function parseTemplateImport(raw) {
  const parsed = JSON.parse(raw);
  const template = normalizeImportedTemplate(parsed);

  if (!template) {
    throw new Error("Template JSON is missing required fields.");
  }

  return template;
}

export function normalizeImportedTemplate(input) {
  if (!input || typeof input !== "object") return null;

  const name = cleanText(input.name || input.title || "Imported Template", MAX_TEMPLATE_NAME);
  const idSource = cleanText(input.id || name, 60);
  const sections = Array.isArray(input.sections)
    ? input.sections.filter(section => ALLOWED_SECTIONS.has(section))
    : DEFAULT_SECTIONS;

  const layout = input.layout === "sidebar" || input.layout === "compact" ? input.layout : "single";
  const accent = cleanColor(input.accent, "#335266");
  const sidebar = cleanColor(input.sidebar, "#eef4f7");
  const font = cleanFont(input.font);

  return {
    id: `imported-${slugify(idSource) || Date.now()}`,
    name,
    desc: cleanText(input.desc || input.description || "Imported JSON layout", 90),
    tag: "Imported",
    accent,
    layout,
    sidebar,
    font,
    sections: sections.length ? sections : DEFAULT_SECTIONS,
    imported: true,
  };
}

function cleanText(value, maxLength) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function cleanColor(value, fallback) {
  const color = String(value || "").trim();
  return /^#[0-9a-f]{6}$/i.test(color) ? color : fallback;
}

function cleanFont(value) {
  const font = String(value || "").trim().toLowerCase();
  if (font === "serif") return "Georgia, serif";
  if (font === "mono" || font === "monospace") return "'Courier New', monospace";
  return "'Segoe UI', Arial, sans-serif";
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 42);
}
