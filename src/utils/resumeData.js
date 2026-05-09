import { CAREER_FIELDS, EXPERIENCE_LEVELS, FORM_FIELDS, ROLES, TEMPLATES } from "../constants";

const STORAGE_KEY = "resume-builder:draft:v1";
const MAX_FIELD_LENGTH = 4000;
const FIELD_KEYS = FORM_FIELDS.map(field => field.key);
const FIELD_KEY_SET = new Set(FIELD_KEYS);
const URL_FIELD_KEYS = new Set(["linkedin", "github", "portfolio"]);
const DEFAULT_LINK_MODES = {
  linkedin: true,
  github: true,
  portfolio: true,
};
const BULLET_SECTIONS = ["experience", "projects", "achievements"];
const DEFAULT_BULLET_STYLES = {
  experience: { mode: "default", symbol: "•" },
  projects: { mode: "default", symbol: "•" },
  achievements: { mode: "default", symbol: "•" },
};
const ROLE_IDS = new Set(ROLES.map(role => role.id));
const EXPERIENCE_LEVEL_IDS = new Set(EXPERIENCE_LEVELS.map(level => level.id));
const CAREER_FIELD_IDS = new Set(CAREER_FIELDS.map(field => field.id));
const TEMPLATE_IDS = new Set(TEMPLATES.map(template => template.id));

export function sanitizeFormData(data) {
  if (!data || typeof data !== "object") return {};

  return FIELD_KEYS.reduce((safe, key) => {
    const value = data[key];
    if (value === undefined || value === null) return safe;

    const normalized = normalizeFieldValue(key, value);
    if (normalized) safe[key] = normalized;
    return safe;
  }, {});
}

export function normalizeFieldValue(key, value) {
  if (!FIELD_KEY_SET.has(key)) return "";

  const normalized = String(value)
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .slice(0, MAX_FIELD_LENGTH);

  if (URL_FIELD_KEYS.has(key)) {
    return normalized.trim().slice(0, 600);
  }

  return normalized;
}

export function getFieldIssue(field, value, linkMode = true) {
  if (!value) return "";
  if (URL_FIELD_KEYS.has(field.key) && linkMode && !isAllowedUrl(value)) {
    return "Use a valid http or https link.";
  }
  return "";
}

export function shallowEqualFormData(a, b) {
  const left = sanitizeFormData(a);
  const right = sanitizeFormData(b);
  return FIELD_KEYS.every(key => (left[key] || "") === (right[key] || ""));
}

export function loadResumeDraft(importedTemplates = []) {
  if (typeof window === "undefined") return getEmptyDraft();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getEmptyDraft();

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return getEmptyDraft();

    return {
      experienceLevel: EXPERIENCE_LEVEL_IDS.has(parsed.experienceLevel) ? parsed.experienceLevel : null,
      careerField: CAREER_FIELD_IDS.has(parsed.careerField) ? parsed.careerField : normalizeLegacyCareerField(parsed.role),
      role: ROLE_IDS.has(parsed.role) ? parsed.role : null,
      template: isKnownTemplate(parsed.template, importedTemplates) ? parsed.template : "classic",
      theme: parsed.theme === "light" ? "light" : "dark",
      formData: sanitizeFormData(parsed.formData),
      linkModes: sanitizeLinkModes(parsed.linkModes),
      bulletStyles: sanitizeBulletStyles(parsed.bulletStyles),
    };
  } catch {
    return getEmptyDraft();
  }
}

export function saveResumeDraft({ experienceLevel, careerField, role, template, theme, formData, linkModes, bulletStyles, importedTemplates = [] }) {
  if (typeof window === "undefined") return;

  try {
    const draft = {
      role: ROLE_IDS.has(role) ? role : null,
      experienceLevel: EXPERIENCE_LEVEL_IDS.has(experienceLevel) ? experienceLevel : null,
      careerField: CAREER_FIELD_IDS.has(careerField) ? careerField : null,
      template: isKnownTemplate(template, importedTemplates) ? template : "classic",
      theme: theme === "light" ? "light" : "dark",
      formData: sanitizeFormData(formData),
      linkModes: sanitizeLinkModes(linkModes),
      bulletStyles: sanitizeBulletStyles(bulletStyles),
      savedAt: new Date().toISOString(),
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Autosave should never break the builder if storage is unavailable.
  }
}

function isKnownTemplate(template, importedTemplates = []) {
  return TEMPLATE_IDS.has(template) || importedTemplates.some(item => item.id === template);
}

function getEmptyDraft() {
  return {
    role: null,
    experienceLevel: null,
    careerField: null,
    template: "classic",
    theme: "dark",
    formData: {},
    linkModes: DEFAULT_LINK_MODES,
    bulletStyles: DEFAULT_BULLET_STYLES,
  };
}

export function sanitizeLinkModes(linkModes) {
  return Object.keys(DEFAULT_LINK_MODES).reduce((safe, key) => {
    safe[key] = linkModes?.[key] === false ? false : true;
    return safe;
  }, {});
}

export function sanitizeBulletStyles(styles) {
  return BULLET_SECTIONS.reduce((safe, key) => {
    const section = styles?.[key];
    const mode = section?.mode === "custom" ? "custom" : "default";
    const normalizedSymbol = String(section?.symbol || "").trim().slice(0, 2);
    safe[key] = {
      mode,
      symbol: mode === "custom" && normalizedSymbol ? normalizedSymbol : "•",
    };
    return safe;
  }, {});
}

function normalizeLegacyCareerField(role) {
  if (CAREER_FIELD_IDS.has(role)) return role;
  if (role === "finance" || role === "manager") return "business";
  if (role === "fresher") return null;
  return null;
}

function isAllowedUrl(value) {
  const trimmed = String(value).trim();
  if (!trimmed) return true;

  try {
    const candidate = /^[a-z][a-z\d+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(candidate);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
