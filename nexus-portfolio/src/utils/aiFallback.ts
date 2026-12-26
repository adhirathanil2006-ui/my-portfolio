import { PORTFOLIO_CONFIG } from "../config/portfolio";

/**
 * Honest grounded fallback used when NEXUS is hosted statically (e.g. GitHub Pages)
 * without the Node.js backend running. Always grounded strictly in PORTFOLIO_CONFIG.
 */
export function buildStaticPortfolioAnswer(userMessage: string): string {
  const q = userMessage.toLowerCase();
  const { identity, projects, contact } = PORTFOLIO_CONFIG;

  if (q.includes("12") || q.includes("school") || q.includes("erode") || q.includes("tamil")) {
    return `${identity.fullName} studied up to Class 12 at ${identity.school} in ${identity.schoolLocation}, before pursuing B.Tech in Information Technology at ${identity.college} in ${identity.location}.`;
  }

  if (q.includes("who") || q.includes("developer") || q.includes("about")) {
    return `${identity.fullName} is a ${identity.role} at ${identity.college} (${identity.location}), schooled up to Class 12 at ${identity.school}, ${identity.schoolLocation}. He completed a Data Science & ML internship at Nest Digital.`;
  }

  if (q.includes("technolog") || q.includes("skill") || q.includes("stack")) {
    return "He works with Python, C++, JavaScript, HTML, CSS, React (learning), NumPy, Pandas, Matplotlib, Scikit-learn, Git, GitHub, Database Management, and Cloud Computing.";
  }

  if (q.includes("insightx")) {
    const ix = projects.find((p) => p.id === "insightx");
    return ix
      ? `${ix.title} (${ix.status}): ${ix.tagline} — ${ix.description} Stack: ${ix.techStack.join(", ")}.`
      : "InsightX is a planned AI-Powered Business Intelligence Dashboard concept.";
  }

  if (q.includes("interest") || q.includes("focus")) {
    return "His strongest technical interests are Artificial Intelligence & Machine Learning, interactive Web Development, Data Analytics, Cloud Computing, and Software Engineering.";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("reach")) {
    return `You can reach ${identity.fullName} by email at ${contact.email}, via the Connect section on this page, or on GitHub at ${contact.githubUrl}.`;
  }

  if (q.includes("opportunit") || q.includes("intern") || q.includes("hire")) {
    return `${identity.fullName} is currently ${identity.statusText} and open to internships, AI builds, and creative frontend/software engineering roles.`;
  }

  return `Ask me about ${identity.fullName}'s education (B.Tech IT in Kerala & Class 12 in Erode, Tamil Nadu), technical stack, project concepts like InsightX, or contact email (${contact.email}).`;
}
