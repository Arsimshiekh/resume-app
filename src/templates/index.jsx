import { memo } from "react";
import { getResumeContactLinks, LinkRenderer } from "../utils/links.jsx";

const PAGE = {
  background: "#fff",
  color: "#111827",
  minHeight: 900,
};

const SECTION_KEYS = ["summary", "skills", "experience", "education", "projects", "achievements", "certifications"];

const LABELS = {
  summary: "Summary",
  skills: "Skills",
  experience: "Experience",
  education: "Education",
  projects: "Projects",
  achievements: "Achievements",
  projectLinks: "Project Links",
  certifications: "Certifications",
};

function Section({ title, sectionKey, body, bulletStyles, accent = "#111827", divider = true }) {
  if (!body) return null;

  return (
    <section style={{ marginBottom: 18 }}>
      <h2 style={{ margin: 0, color: accent, fontSize: 11, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase" }}>
        {title}
      </h2>
      {divider && <div style={{ height: 1, marginTop: 5, marginBottom: 7, background: "#d1d5db" }} />}
      <SectionBody body={body} sectionKey={sectionKey} bulletStyles={bulletStyles} />
    </section>
  );
}

function SectionBody({ body, sectionKey, bulletStyles }) {
  const blocks = parseSectionBlocks(body);
  const bulletSymbol = getBulletSymbol(sectionKey, bulletStyles);

  if (blocks.length === 0) return null;

  return (
    <div style={{ fontSize: 11.5, lineHeight: 1.7 }}>
      {blocks.map((block, index) => {
        if (block.type === "list") {
          return (
            <div key={`list-${index}`} style={{ marginTop: 2 }}>
              {block.items.map((item, itemIndex) => (
                <div key={`${item}-${itemIndex}`} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 2 }}>
                  <span style={{ width: 10, lineHeight: 1.7 }}>{bulletSymbol}</span>
                  <span style={{ flex: 1 }}>{item}</span>
                </div>
              ))}
            </div>
          );
        }

        return (
          <div key={`text-${index}`} style={{ marginBottom: 3, whiteSpace: "pre-wrap" }}>
            {block.text}
          </div>
        );
      })}
    </div>
  );
}

function getBulletSymbol(sectionKey, bulletStyles) {
  if (!sectionKey) return "•";
  const style = bulletStyles?.[sectionKey];
  if (!style || style.mode !== "custom") return "•";
  const symbol = String(style.symbol || "").trim();
  return symbol || "•";
}

function parseSectionBlocks(body) {
  const blocks = [];
  let currentList = null;

  String(body || "")
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean)
    .forEach(line => {
      const bullet = line.match(/^[-*]\s+(.+)$/);

      if (bullet) {
        if (!currentList) {
          currentList = { type: "list", items: [] };
          blocks.push(currentList);
        }
        currentList.items.push(bullet[1]);
        return;
      }

      currentList = null;
      blocks.push({ type: "text", text: line });
    });

  return blocks;
}

function ContactRow({ data, style }) {
  const items = getResumeContactLinks(data);
  if (items.length === 0) return null;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", fontSize: 10.5, ...style }}>
      {items.map(item => <ContactItem key={`${item.type}-${item.label}`} link={item} />)}
    </div>
  );
}

function ContactItem({ link }) {
  return (
    <LinkRenderer
      link={link}
      style={{ color: "inherit", textDecoration: link.isClickable ? "underline" : "none", overflowWrap: "anywhere" }}
    />
  );
}

function Initials({ name }) {
  return String(name || "?").trim().charAt(0).toUpperCase();
}

function splitSkills(skills) {
  return String(skills || "")
    .split(/[,\n]/)
    .map(skill => skill.trim())
    .filter(Boolean);
}

function TemplateClassicBase({ data }) {
  return (
    <div style={{ ...PAGE, padding: "40px 44px", fontFamily: "Georgia, serif" }}>
      <header style={{ marginBottom: 18, borderBottom: "2px solid #111827", paddingBottom: 14, textAlign: "center" }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: 2 }}>{data.name || "YOUR NAME"}</h1>
        <p style={{ margin: "5px 0 0", color: "#4b5563", fontSize: 13 }}>{data.title || "Your Title"}</p>
        <ContactRow data={data} style={{ justifyContent: "center", marginTop: 9, color: "#4b5563" }} />
      </header>
      {SECTION_KEYS.map(key => <Section key={key} sectionKey={key} title={LABELS[key]} body={data[key]} bulletStyles={data.bulletStyles} />)}
      <Section title="Project Links" sectionKey="projectLinks" body={data.projectLinks} bulletStyles={data.bulletStyles} />
    </div>
  );
}

function TemplateModernBase({ data }) {
  const skills = splitSkills(data.skills);

  return (
    <div style={{ ...PAGE, display: "flex", fontFamily: "'Segoe UI', Arial, sans-serif" }}>
      <aside style={{ width: 190, flexShrink: 0, background: "#1d4ed8", color: "#fff", padding: "32px 18px" }}>
        <div style={{ display: "flex", width: 64, height: 64, margin: "0 auto 14px", alignItems: "center", justifyContent: "center", borderRadius: "50%", background: "#1e40af", fontSize: 26, fontWeight: 800 }}>
          <Initials name={data.name} />
        </div>
        <SidebarBlock title="Contact">
          {getResumeContactLinks(data).map(item => (
            <div key={`${item.type}-${item.label}`} style={{ marginBottom: 5, overflowWrap: "anywhere" }}>
              <ContactItem link={item} />
            </div>
          ))}
        </SidebarBlock>
        {skills.length > 0 && (
          <SidebarBlock title="Skills">
            {skills.map(skill => (
              <div key={skill} style={{ marginBottom: 5, borderRadius: 4, background: "rgba(255,255,255,0.15)", padding: "4px 7px" }}>{skill}</div>
            ))}
          </SidebarBlock>
        )}
        {data.certifications && <SidebarBlock title="Certifications">{data.certifications}</SidebarBlock>}
      </aside>
      <main style={{ flex: 1, padding: "32px 28px" }}>
        <h1 style={{ margin: 0, color: "#1e3a8a", fontSize: 24, fontWeight: 800 }}>{data.name || "YOUR NAME"}</h1>
        <p style={{ margin: "4px 0 22px", color: "#2563eb", fontSize: 13 }}>{data.title || "Your Title"}</p>
        <Section title="About Me" sectionKey="summary" body={data.summary} bulletStyles={data.bulletStyles} accent="#1d4ed8" divider={false} />
        <Section title="Experience" sectionKey="experience" body={data.experience} bulletStyles={data.bulletStyles} accent="#1d4ed8" divider={false} />
        <Section title="Education" sectionKey="education" body={data.education} bulletStyles={data.bulletStyles} accent="#1d4ed8" divider={false} />
        <Section title="Projects" sectionKey="projects" body={data.projects} bulletStyles={data.bulletStyles} accent="#1d4ed8" divider={false} />
        <Section title="Achievements" sectionKey="achievements" body={data.achievements} bulletStyles={data.bulletStyles} accent="#1d4ed8" divider={false} />
        <Section title="Project Links" sectionKey="projectLinks" body={data.projectLinks} bulletStyles={data.bulletStyles} accent="#1d4ed8" divider={false} />
      </main>
    </div>
  );
}

function SidebarBlock({ title, children }) {
  return (
    <section style={{ marginTop: 18, fontSize: 10, lineHeight: 1.55, opacity: 0.88 }}>
      <h2 style={{ margin: "0 0 7px", fontSize: 10, fontWeight: 700, letterSpacing: 1.4, opacity: 0.65, textTransform: "uppercase" }}>{title}</h2>
      {children}
    </section>
  );
}

function TemplateCreativeBase({ data }) {
  return (
    <div style={{ ...PAGE, fontFamily: "'Trebuchet MS', Arial, sans-serif" }}>
      <header style={{ background: "#be123c", color: "#fff", padding: "36px 44px" }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 900 }}>{data.name || "YOUR NAME"}</h1>
        <p style={{ margin: "4px 0 0", fontSize: 14, opacity: 0.9 }}>{data.title || "Your Title"}</p>
      <ContactRow data={data} style={{ marginTop: 10, opacity: 0.82 }} />
      </header>
      <main style={{ padding: "28px 44px" }}>
        {SECTION_KEYS.map(key => <Section key={key} sectionKey={key} title={LABELS[key]} body={data[key]} bulletStyles={data.bulletStyles} accent="#be123c" />)}
        <Section title="Project Links" sectionKey="projectLinks" body={data.projectLinks} bulletStyles={data.bulletStyles} accent="#be123c" />
      </main>
    </div>
  );
}

function TemplateMinimalBase({ data }) {
  return (
    <div style={{ ...PAGE, padding: "52px 56px", color: "#1f2937", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
      <header style={{ marginBottom: 36 }}>
        <h1 style={{ margin: 0, fontSize: 30, fontWeight: 300, letterSpacing: 4, textTransform: "uppercase" }}>{data.name || "YOUR NAME"}</h1>
        <p style={{ margin: "6px 0 0", color: "#6b7280", fontSize: 12, letterSpacing: 2.5, textTransform: "uppercase" }}>{data.title || "Your Title"}</p>
        <ContactRow data={data} style={{ marginTop: 11, color: "#6b7280", letterSpacing: 0.5 }} />
      </header>
      {SECTION_KEYS.filter(key => key !== "certifications").map(key => (
        <Section key={key} sectionKey={key} title={LABELS[key]} body={data[key]} bulletStyles={data.bulletStyles} accent="#6b7280" divider={false} />
      ))}
      <Section title="Project Links" sectionKey="projectLinks" body={data.projectLinks} bulletStyles={data.bulletStyles} accent="#6b7280" divider={false} />
    </div>
  );
}

function TemplateExecutiveBase({ data }) {
  return (
    <div style={{ ...PAGE, fontFamily: "Garamond, Georgia, serif" }}>
      <header style={{ background: "#1e293b", color: "#fff", padding: "36px 48px" }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: 2.4 }}>{data.name || "YOUR NAME"}</h1>
        <p style={{ margin: "7px 0 0", color: "#cbd5e1", fontSize: 12, letterSpacing: 3, textTransform: "uppercase" }}>{data.title || "Executive"}</p>
        <ContactRow data={data} style={{ marginTop: 14, color: "#cbd5e1", fontSize: 11 }} />
      </header>
      <main style={{ padding: "28px 48px" }}>
        <Section title="Executive Summary" sectionKey="summary" body={data.summary} bulletStyles={data.bulletStyles} accent="#1e293b" />
        <Section title="Core Competencies" sectionKey="skills" body={data.skills} bulletStyles={data.bulletStyles} accent="#1e293b" />
        <Section title="Professional Experience" sectionKey="experience" body={data.experience} bulletStyles={data.bulletStyles} accent="#1e293b" />
        <Section title="Education" sectionKey="education" body={data.education} bulletStyles={data.bulletStyles} accent="#1e293b" />
        <Section title="Key Projects" sectionKey="projects" body={data.projects} bulletStyles={data.bulletStyles} accent="#1e293b" />
        <Section title="Achievements" sectionKey="achievements" body={data.achievements} bulletStyles={data.bulletStyles} accent="#1e293b" />
        <Section title="Project Links" sectionKey="projectLinks" body={data.projectLinks} bulletStyles={data.bulletStyles} accent="#1e293b" />
        <Section title="Certifications" sectionKey="certifications" body={data.certifications} bulletStyles={data.bulletStyles} accent="#1e293b" />
      </main>
    </div>
  );
}

function TemplateTechBase({ data }) {
  return (
    <div style={{ ...PAGE, background: "#0f172a", color: "#e2e8f0", padding: "36px 44px", fontFamily: "'Courier New', monospace" }}>
      <header style={{ marginBottom: 28, borderLeft: "3px solid #0891b2", paddingLeft: 18 }}>
        <h1 style={{ margin: 0, color: "#67e8f9", fontSize: 24, fontWeight: 700 }}>{data.name || "YOUR_NAME"}</h1>
        <p style={{ margin: "4px 0 0", color: "#94a3b8", fontSize: 12 }}>{`// ${data.title || "Developer"}`}</p>
        <ContactRow data={data} style={{ marginTop: 10, color: "#94a3b8" }} />
      </header>
      {SECTION_KEYS.map(key => (
        data[key] && (
          <section key={key} style={{ marginBottom: 22 }}>
            <h2 style={{ margin: "0 0 8px", color: "#67e8f9", fontSize: 10, letterSpacing: 2 }}>{`[ ${LABELS[key].toUpperCase()} ]`}</h2>
            <div style={{ color: "#cbd5e1", fontSize: 11, lineHeight: 1.7 }}>{renderTechBody(data[key], key, data.bulletStyles)}</div>
          </section>
        )
      ))}
      {data.projectLinks && (
        <section style={{ marginBottom: 22 }}>
          <h2 style={{ margin: "0 0 8px", color: "#67e8f9", fontSize: 10, letterSpacing: 2 }}>[ PROJECT LINKS ]</h2>
          <div style={{ color: "#cbd5e1", fontSize: 11, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{data.projectLinks}</div>
        </section>
      )}
    </div>
  );
}

function renderTechBody(body, sectionKey, bulletStyles) {
  const blocks = parseSectionBlocks(body);
  const symbol = getBulletSymbol(sectionKey, bulletStyles);

  return blocks.map((block, index) => {
    if (block.type === "list") {
      return (
        <div key={`tech-list-${index}`} style={{ marginBottom: 3 }}>
          {block.items.map((item, itemIndex) => (
            <div key={`tech-item-${itemIndex}`} style={{ display: "flex", gap: 8 }}>
              <span style={{ width: 10 }}>{symbol}</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      );
    }

    return <div key={`tech-text-${index}`} style={{ whiteSpace: "pre-wrap" }}>{block.text}</div>;
  });
}

function TemplateElegantBase({ data }) {
  return (
    <div style={{ ...PAGE, background: "#fffdf7", borderTop: "6px solid #b45309", color: "#2d1b00", padding: "48px 52px", fontFamily: "'Palatino Linotype', Palatino, serif" }}>
      <header style={{ marginBottom: 32, textAlign: "center" }}>
        <h1 style={{ margin: 0, color: "#78350f", fontSize: 28, fontWeight: 700, letterSpacing: 3 }}>{data.name || "YOUR NAME"}</h1>
        <p style={{ margin: "6px 0 0", color: "#b45309", fontSize: 12, letterSpacing: 2.4 }}>{data.title || "Your Title"}</p>
        <div style={{ height: 1, margin: "12px 0", background: "#d97706" }} />
        <ContactRow data={data} style={{ justifyContent: "center", color: "#92400e" }} />
      </header>
      {SECTION_KEYS.map(key => <Section key={key} sectionKey={key} title={LABELS[key]} body={data[key]} bulletStyles={data.bulletStyles} accent="#78350f" />)}
      <Section title="Project Links" sectionKey="projectLinks" body={data.projectLinks} bulletStyles={data.bulletStyles} accent="#78350f" />
    </div>
  );
}

function TemplateCompactBase({ data }) {
  return (
    <div style={{ ...PAGE, fontFamily: "Calibri, 'Segoe UI', Arial, sans-serif" }}>
      <header style={{ background: "#4b5b81", color: "#fff", padding: "26px 32px" }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>{data.name || "YOUR NAME"}</h1>
        <p style={{ margin: "3px 0 0", fontSize: 12, opacity: 0.9 }}>{data.title || "Your Title"}</p>
        <ContactRow data={data} style={{ marginTop: 8, opacity: 0.8 }} />
      </header>
      <main style={{ display: "grid", gridTemplateColumns: "180px 1fr", minHeight: 800 }}>
        <aside style={{ borderRight: "1px solid #e5e7eb", padding: "20px 18px" }}>
          <Section title="Skills" sectionKey="skills" body={data.skills} bulletStyles={data.bulletStyles} accent="#4b5b81" />
          <Section title="Education" sectionKey="education" body={data.education} bulletStyles={data.bulletStyles} accent="#4b5b81" />
          <Section title="Certifications" sectionKey="certifications" body={data.certifications} bulletStyles={data.bulletStyles} accent="#4b5b81" />
        </aside>
        <div style={{ padding: "20px 22px" }}>
          <Section title="Summary" sectionKey="summary" body={data.summary} bulletStyles={data.bulletStyles} accent="#4b5b81" />
          <Section title="Experience" sectionKey="experience" body={data.experience} bulletStyles={data.bulletStyles} accent="#4b5b81" />
          <Section title="Projects" sectionKey="projects" body={data.projects} bulletStyles={data.bulletStyles} accent="#4b5b81" />
          <Section title="Achievements" sectionKey="achievements" body={data.achievements} bulletStyles={data.bulletStyles} accent="#4b5b81" />
          <Section title="Project Links" sectionKey="projectLinks" body={data.projectLinks} bulletStyles={data.bulletStyles} accent="#4b5b81" />
        </div>
      </main>
    </div>
  );
}

export const TemplateClassic = memo(TemplateClassicBase);
export const TemplateModern = memo(TemplateModernBase);
export const TemplateCreative = memo(TemplateCreativeBase);
export const TemplateMinimal = memo(TemplateMinimalBase);
export const TemplateExecutive = memo(TemplateExecutiveBase);
export const TemplateTech = memo(TemplateTechBase);
export const TemplateElegant = memo(TemplateElegantBase);
export const TemplateCompact = memo(TemplateCompactBase);

function ImportedTemplateBase({ data, template }) {
  const sections = template?.sections?.length ? template.sections : [...SECTION_KEYS, "projectLinks"];
  const accent = template?.accent || "#335266";
  const isSidebar = template?.layout === "sidebar";
  const isCompact = template?.layout === "compact";
  const fontFamily = template?.font || "'Segoe UI', Arial, sans-serif";
  const bodySections = isSidebar ? sections.filter(key => !["skills", "education", "certifications"].includes(key)) : sections;
  const sidebarSections = sections.filter(key => ["skills", "education", "certifications"].includes(key));

  return (
    <div style={{ ...PAGE, color: "#17202a", fontFamily }}>
      <header style={{ padding: isCompact ? "28px 34px 18px" : "38px 44px 24px", borderBottom: `3px solid ${accent}` }}>
        <h1 style={{ margin: 0, color: accent, fontSize: isCompact ? 23 : 28, fontWeight: 800, letterSpacing: 0.4 }}>
          {data.name || "YOUR NAME"}
        </h1>
        <p style={{ margin: "5px 0 0", color: "#4b5563", fontSize: 13 }}>{data.title || "Your Title"}</p>
        <ContactRow data={data} style={{ marginTop: 10, color: "#5f6b7a" }} />
      </header>
      <main style={{
        display: isSidebar ? "grid" : "block",
        gridTemplateColumns: isSidebar ? "200px 1fr" : undefined,
        gap: isSidebar ? 24 : undefined,
        padding: isCompact ? "22px 34px" : "28px 44px",
      }}>
        {isSidebar && (
          <aside style={{ background: template?.sidebar || "#eef4f7", borderRadius: 6, padding: 18 }}>
            {sidebarSections.map(key => <Section key={key} sectionKey={key} title={LABELS[key]} body={data[key]} bulletStyles={data.bulletStyles} accent={accent} divider={false} />)}
          </aside>
        )}
        <div>
          {bodySections.map(key => <Section key={key} sectionKey={key} title={LABELS[key]} body={data[key]} bulletStyles={data.bulletStyles} accent={accent} divider={!isCompact} />)}
        </div>
      </main>
    </div>
  );
}

export const ImportedTemplate = memo(ImportedTemplateBase);

export const TEMPLATE_MAP = {
  classic: TemplateClassic,
  modern: TemplateModern,
  creative: TemplateCreative,
  minimal: TemplateMinimal,
  executive: TemplateExecutive,
  tech: TemplateTech,
  elegant: TemplateElegant,
  compact: TemplateCompact,
};

export function getTemplateComponent(templateId, importedTemplates = []) {
  if (TEMPLATE_MAP[templateId]) return TEMPLATE_MAP[templateId];

  const imported = importedTemplates.find(template => template.id === templateId);
  if (!imported) return TEMPLATE_MAP.classic;

  return function ImportedTemplateRenderer({ data }) {
    return <ImportedTemplate data={data} template={imported} />;
  };
}
