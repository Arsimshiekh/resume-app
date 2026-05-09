const KEYWORD_GROUPS = [
  ["react", "javascript", "typescript", "node", "python", "sql", "aws", "docker", "figma", "excel"],
  ["managed", "built", "improved", "launched", "reduced", "increased", "designed", "led", "created"],
  ["performance", "accessibility", "analytics", "testing", "automation", "reporting", "collaboration"],
];

const REQUIRED_SECTIONS = ["summary", "skills", "experience", "education"];

export function calculateAtsScore(formData = {}) {
  const text = Object.values(formData).filter(Boolean).join("\n").toLowerCase();
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const bulletCount = (text.match(/(^|\n)\s*-/g) || []).length;
  const metricCount = (text.match(/\b\d+[%+]?|\$\d+/g) || []).length;
  const completedSections = REQUIRED_SECTIONS.filter(key => String(formData[key] || "").trim()).length;
  const contactCount = ["phone", "location", "linkedin", "github", "portfolio"].filter(key => String(formData[key] || "").trim()).length;
  const keywordHits = KEYWORD_GROUPS.flat().filter(keyword => text.includes(keyword)).length;
  const averageSentenceLength = getAverageSentenceLength(text);

  const formattingScore = clamp(Math.round(
    completedSections * 16 +
    Math.min(bulletCount, 8) * 3 +
    contactCount * 5 +
    (wordCount >= 180 && wordCount <= 750 ? 16 : 6)
  ));

  const keywordScore = clamp(Math.round(
    Math.min(keywordHits, 14) * 6 +
    (String(formData.skills || "").split(/[,\n]/).filter(Boolean).length >= 6 ? 16 : 6)
  ));

  const readabilityScore = clamp(Math.round(
    (averageSentenceLength <= 24 ? 46 : 28) +
    (wordCount >= 120 ? 18 : 8) +
    (bulletCount >= 3 ? 20 : 8) +
    (text.length && !/[^\x00-\x7F]{4,}/.test(text) ? 10 : 6)
  ));

  const skillsRelevanceScore = clamp(Math.round(
    Math.min(String(formData.skills || "").split(/[,\n]/).filter(Boolean).length, 12) * 5 +
    KEYWORD_GROUPS[0].filter(keyword => text.includes(keyword)).length * 5
  ));

  const finalScore = clamp(Math.round(
    formattingScore * 0.28 +
    keywordScore * 0.28 +
    readabilityScore * 0.22 +
    skillsRelevanceScore * 0.22 +
    Math.min(metricCount, 5) * 2
  ));

  return {
    finalScore,
    formattingScore,
    keywordScore,
    readabilityScore,
    skillsRelevanceScore,
    wordCount,
    bulletCount,
    metricCount,
    completedSections,
    tips: buildTips({ formData, wordCount, bulletCount, metricCount, keywordHits, completedSections }),
  };
}

function buildTips({ formData, wordCount, bulletCount, metricCount, keywordHits, completedSections }) {
  const tips = [];

  if (completedSections < REQUIRED_SECTIONS.length) tips.push("Add summary, skills, experience, and education sections so parsers can classify the resume quickly.");
  if (keywordHits < 8) tips.push("Mirror important job-description keywords in your summary, skills, and experience bullets.");
  if (bulletCount < 3) tips.push("Use short achievement bullets under experience and projects instead of long paragraphs.");
  if (metricCount < 2) tips.push("Add measurable outcomes such as percentages, revenue, time saved, users, or team size.");
  if (wordCount < 120) tips.push("Add more role-specific detail. Very short resumes can look underdeveloped to both ATS and recruiters.");
  if (!String(formData.skills || "").includes(",")) tips.push("Separate skills with commas or new lines so they are easier to parse.");

  return tips.slice(0, 5);
}

function getAverageSentenceLength(text) {
  const sentences = text.split(/[.!?]+/).map(item => item.trim()).filter(Boolean);
  if (!sentences.length) return 0;
  const words = sentences.reduce((sum, sentence) => sum + sentence.split(/\s+/).filter(Boolean).length, 0);
  return words / sentences.length;
}

function clamp(value) {
  return Math.max(0, Math.min(100, value || 0));
}
