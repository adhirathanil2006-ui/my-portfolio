# NEXUS — AI-Powered Futuristic Developer Portfolio

A 3D interactive developer portfolio for **Adhirath C. Anil** built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, **GSAP**, **Lucide Icons**, and a **Node.js / Express** backend for **NEXUS AI** and validated contact submission.

## Quick Start

1. **Install dependencies**:
   ```bash
   cd nexus-portfolio
   npm install
   ```

2. **Configure environment variables** (optional for live LLM & contact relay):
   ```bash
   copy .env.example .env
   ```
   - Set `GEMINI_API_KEY` or `OPENAI_API_KEY` in `.env` to enable live LLM responses in **NEXUS AI** (otherwise it clearly runs in grounded offline fallback mode).
   - Set `CONTACT_WEBHOOK_URL` (e.g., Formspree / Web3Forms endpoint) in `.env` to enable `/api/contact` delivery.

3. **Run backend + frontend**:
   - Terminal 1 (API server on port `3001`):
     ```bash
     npm run server
     ```
   - Terminal 2 (Vite dev server on port `5173`):
     ```bash
     npm run dev
     ```

4. **Production build**:
   ```bash
   npm run build
   ```

## Customization

Edit `src/config/portfolio.ts` to update:
- Personal details, profile photo (`public/profile.jpg`), and status indicator
- 3D orbital domain nodes (`domains`)
- Projects (`01`–`06`) with `status: "planned" | "in-progress" | "completed"` and real repository/live URLs
- Skills & weights (`skills`)
- Timeline & certifications (`timeline`)
- Contact email, LinkedIn, GitHub, and resume PDF (`public/` + `resumeUrl`)
