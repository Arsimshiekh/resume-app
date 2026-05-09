import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { loadResumeDraft, sanitizeBulletStyles, sanitizeFormData, sanitizeLinkModes, saveResumeDraft, shallowEqualFormData } from "./utils/resumeData";
import { loadImportedTemplates, saveImportedTemplates } from "./utils/importedTemplates";
import { HOMEPAGE_RESUME_EXAMPLES } from "./constants";

const RolePage = lazy(() => import("./pages/RolePage"));
const CareerFieldPage = lazy(() => import("./pages/CareerFieldPage"));
const TemplatePage = lazy(() => import("./pages/TemplatePage"));
const FormPage = lazy(() => import("./pages/FormPage"));
const PreviewPage = lazy(() => import("./pages/PreviewPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const AtsAnalysisPage = lazy(() => import("./pages/AtsAnalysisPage"));
const HowAtsWorksPage = lazy(() => import("./pages/HowAtsWorksPage"));
const InfoPage = lazy(() => import("./pages/InfoPage"));

const STEP_BY_PATH = {
  "/": 1,
  "/career": 2,
  "/template": 3,
  "/form": 4,
};

const MAX_HISTORY = 50;

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [initial] = useState(() => {
    const importedTemplates = loadImportedTemplates();
    return { importedTemplates, draft: loadResumeDraft(importedTemplates) };
  });
  const [importedTemplates, setImportedTemplates] = useState(initial.importedTemplates);
  const [draft] = useState(initial.draft);
  const [experienceLevel, setExperienceLevel] = useState(draft.experienceLevel);
  const [careerField, setCareerField] = useState(draft.careerField);
  const role = getRoleFromCareerField(careerField) || draft.role;
  const [template, setTemplate] = useState(draft.template);
  const [formHistory, setFormHistory] = useState({ past: [], present: draft.formData, future: [] });
  const [linkModes, setLinkModes] = useState(() => sanitizeLinkModes(draft.linkModes));
  const [bulletStyles, setBulletStyles] = useState(() => sanitizeBulletStyles(draft.bulletStyles));
  const [theme, setTheme] = useState(draft.theme);
  const saveTimerRef = useRef(null);

  const formData = formHistory.present;
  const resumeData = { ...formData, linkModes, bulletStyles };
  const currentStep = STEP_BY_PATH[location.pathname] || 1;
  const canUndo = formHistory.past.length > 0;
  const canRedo = formHistory.future.length > 0;

  const toggleTheme = useCallback(() => {
    setTheme(current => current === "dark" ? "light" : "dark");
  }, []);

  const setFormData = useCallback((updater) => {
    setFormHistory(current => {
      const next = sanitizeFormData(typeof updater === "function" ? updater(current.present) : updater);

      if (next === current.present || shallowEqualFormData(next, current.present)) {
        return current;
      }

      return {
        past: [...current.past, current.present].slice(-MAX_HISTORY),
        present: next,
        future: [],
      };
    });
  }, []);

  const undoFormData = useCallback(() => {
    setFormHistory(current => {
      if (current.past.length === 0) return current;

      const previous = current.past[current.past.length - 1];
      return {
        past: current.past.slice(0, -1),
        present: previous,
        future: [current.present, ...current.future],
      };
    });
  }, []);

  const redoFormData = useCallback(() => {
    setFormHistory(current => {
      if (current.future.length === 0) return current;

      const next = current.future[0];
      return {
        past: [...current.past, current.present].slice(-MAX_HISTORY),
        present: next,
        future: current.future.slice(1),
      };
    });
  }, []);

  const handleExperienceSelect = useCallback((id) => {
    setExperienceLevel(id);
    navigate("/career");
  }, [navigate]);

  const handleLoadExample = useCallback((exampleId) => {
    const example = HOMEPAGE_RESUME_EXAMPLES.find(item => item.id === exampleId);
    if (!example) return;

    setExperienceLevel(example.experienceLevel);
    setCareerField(example.careerField);
    setTemplate(example.template);
    setFormData(prev => ({ ...prev, ...example.data }));
    navigate("/form");
  }, [navigate, setFormData]);

  const handleCareerFieldSelect = useCallback((id) => {
    setCareerField(id);
    navigate("/template");
  }, [navigate]);

  const handleTemplateSelect = useCallback((id) => {
    setTemplate(id);
    navigate("/form");
  }, [navigate]);

  const handleImportTemplate = useCallback((importedTemplate) => {
    setImportedTemplates(current => {
      const withoutDuplicate = current.filter(item => item.id !== importedTemplate.id);
      return [importedTemplate, ...withoutDuplicate].slice(0, 12);
    });
  }, []);

  const toggleLinkMode = useCallback((fieldKey) => {
    setLinkModes(current => sanitizeLinkModes({ ...current, [fieldKey]: current[fieldKey] === false }));
  }, []);

  const updateBulletStyle = useCallback((sectionKey, update) => {
    setBulletStyles(current => {
      const nextSection = {
        ...(current[sectionKey] || {}),
        ...update,
      };
      return sanitizeBulletStyles({ ...current, [sectionKey]: nextSection });
    });
  }, []);

  useEffect(() => {
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = window.setTimeout(() => {
      saveResumeDraft({ experienceLevel, careerField, role, template, theme, formData, linkModes, bulletStyles, importedTemplates });
    }, 180);

    return () => {
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, [bulletStyles, careerField, experienceLevel, formData, importedTemplates, linkModes, role, template, theme]);

  useEffect(() => {
    saveImportedTemplates(importedTemplates);
  }, [importedTemplates]);

  useEffect(() => {
    if (location.pathname === "/career" && !experienceLevel) {
      navigate("/", { replace: true });
      return;
    }

    if (location.pathname === "/template" && !careerField) {
      navigate(experienceLevel ? "/career" : "/", { replace: true });
      return;
    }

    if ((location.pathname === "/form" || location.pathname === "/preview") && (!experienceLevel || !careerField || !template)) {
      navigate(!experienceLevel ? "/" : !careerField ? "/career" : "/template", { replace: true });
    }
  }, [careerField, experienceLevel, location.pathname, navigate, template]);

  return (
    <div data-theme={theme} className="flex min-h-screen w-full flex-col bg-[var(--app-bg)] text-[var(--app-text)] transition-colors duration-200">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <div className="flex-1">
        <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/" element={<RolePage onSelect={handleExperienceSelect} onLoadExample={handleLoadExample} />} />
          <Route
            path="/career"
            element={<CareerFieldPage onSelect={handleCareerFieldSelect} onBack={() => navigate("/")} />}
          />
          <Route
            path="/template"
            element={
              <TemplatePage
                currentStep={currentStep}
                selectedTemplate={template}
                importedTemplates={importedTemplates}
                onImportTemplate={handleImportTemplate}
                onSelect={handleTemplateSelect}
                onBack={() => navigate("/career")}
              />
            }
          />
          <Route
            path="/form"
            element={
              <FormPage
                currentStep={currentStep}
                role={role}
                template={template}
                importedTemplates={importedTemplates}
                formData={resumeData}
                setFormData={setFormData}
                linkModes={linkModes}
                onToggleLinkMode={toggleLinkMode}
                bulletStyles={bulletStyles}
                onBulletStyleChange={updateBulletStyle}
                canUndo={canUndo}
                canRedo={canRedo}
                onUndo={undoFormData}
                onRedo={redoFormData}
                onNext={() => navigate("/preview")}
                onBack={() => navigate("/template")}
              />
            }
          />
          <Route
            path="/preview"
            element={<PreviewPage template={template} importedTemplates={importedTemplates} formData={resumeData} onBack={() => navigate("/form")} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/ats-analysis" element={<AtsAnalysisPage formData={formData} />} />
          <Route path="/how-ats-works" element={<HowAtsWorksPage />} />
          {["/features", "/faq", "/privacy", "/terms"].map(path => (
            <Route key={path} path={path} element={<InfoPage path={path} />} />
          ))}
        </Routes>
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}

function getRoleFromCareerField(careerField) {
  if (careerField === "designer" || careerField === "graphic-design") return "designer";
  if (careerField === "frontend" || careerField === "backend" || careerField === "software") return "software";
  if (careerField === "marketing") return "marketing";
  if (careerField === "business") return "manager";
  return null;
}

function PageLoading() {
  return (
    <main className="min-h-[60vh] px-6 py-16">
      <div className="mx-auto h-2 w-40 overflow-hidden rounded-full bg-[var(--app-panel)]">
        <div className="h-full w-1/2 rounded-full bg-[var(--app-accent)]" />
      </div>
    </main>
  );
}
