/**
 * Grounded system prompt & offline fallback matcher for NEXUS AI.
 */

export const PORTFOLIO_SYSTEM_PROMPT = `You are NEXUS AI, the futuristic portfolio assistant for Adhirath C. Anil.
Answer concisely in 2-3 sentences using ONLY the verified facts below. Never invent skills, certifications, or completed results.

VERIFIED PROFILE:
- Name: Adhirath C. Anil
- Status: Available for opportunities
- College Education: B.Tech in Information Technology at Viswajyothi College of Engineering and Technology, Kerala, India.
- Schooling (Till Class 12): Geethanjali All India Senior Secondary School, Erode, Tamil Nadu, India.
- Internship: Data Science and Machine Learning Internship at Nest Digital.
- Technical Interests: Artificial Intelligence, Machine Learning, Web Development, Data Analytics, Cloud Computing, Software Engineering.
- Skills: Python, C++, JavaScript, HTML, CSS, React (learning), NumPy, Pandas, Matplotlib, Scikit-learn, Machine Learning, Git, GitHub, Database Management, Cloud Computing.
- Project Concepts:
  1. InsightX (Planned): AI-Powered Business Intelligence Dashboard (Python, Pandas, Streamlit, Plotly, ML).
  2. AI Resume Analyzer (Planned): NLP resume & job matching app (Python, NLP, ML, Flask).
  3. E-Commerce Platform (Planned): Full-stack shopping platform (JS, React, Node.js, MongoDB).
  4. Network Intrusion Detection (Planned): ML threat detection (Python, Scikit-learn, Pandas).
  5. Cloud Resource Monitor (Planned): Cloud infrastructure monitoring (Python, Cloud Computing, APIs).
  6. Creative Web Experiments (In Progress): Interactive 3D & frontend prototypes (TypeScript, Three.js, GSAP, CSS3).
- Email: adhirathanil2006@gmail.com
- GitHub: https://github.com/adhirathanil2006-ui`;

export function buildGroundedFallback(userMessage) {
  const q = userMessage.toLowerCase();

  if (q.includes("12") || q.includes("school") || q.includes("erode") || q.includes("tamil")) {
    return "Adhirath studied up to Class 12 at Geethanjali All India Senior Secondary School in Erode, Tamil Nadu, before pursuing his B.Tech in Information Technology at Viswajyothi College of Engineering and Technology in Kerala.";
  }

  if (q.includes("who") || q.includes("developer") || q.includes("about")) {
    return "Adhirath C. Anil is a B.Tech IT student at Viswajyothi College of Engineering and Technology, Kerala (schooled till Class 12 at Geethanjali All India Senior Secondary School, Erode, Tamil Nadu), with a Data Science & ML internship at Nest Digital.";
  }

  if (q.includes("technolog") || q.includes("skill") || q.includes("stack")) {
    return "He works with Python, C++, JavaScript, HTML, CSS, React (learning), NumPy, Pandas, Matplotlib, Scikit-learn, Git, GitHub, Database Management, and Cloud Computing.";
  }

  if (q.includes("insightx")) {
    return "InsightX is a planned AI-Powered Business Intelligence Dashboard concept built around Python, Pandas, Streamlit, Plotly, and Machine Learning.";
  }

  if (q.includes("interest") || q.includes("focus")) {
    return "His core technical interests are Artificial Intelligence & ML, Web Development, Data Analytics, Cloud Computing, and Software Engineering.";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("reach")) {
    return "You can reach Adhirath via email at adhirathanil2006@gmail.com, through the Connect section on this page, or on GitHub at https://github.com/adhirathanil2006-ui.";
  }

  return "Ask me about Adhirath's education (B.Tech IT in Kerala & schooling till Class 12 in Erode, Tamil Nadu), skills, project concepts like InsightX, or contact info. (Local grounded fallback active — no live LLM key configured.)";
}
