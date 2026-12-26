import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "../config/portfolio";
import { MagneticButton } from "./MagneticButton";

export function ContactSection() {
  const { contact } = PORTFOLIO_CONFIG;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
    mailtoFallback?: string;
  } | null>(null);

  const buildMailtoUrl = () => {
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    return `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFeedback({
        type: "error",
        text: "Please complete all fields before transmitting.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("./api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setFeedback({
          type: "error",
          text: "No backend relay is running on this static host. Use the direct email link below to send your message.",
          mailtoFallback: buildMailtoUrl(),
        });
        return;
      }

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok) {
        setFeedback({
          type: "error",
          text:
            data.error ||
            "Contact endpoint is not configured yet. Please send via your email app below.",
          mailtoFallback: buildMailtoUrl(),
        });
        return;
      }

      setFeedback({
        type: "success",
        text: data.message || "Message transmitted successfully.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setFeedback({
        type: "error",
        text: "Backend relay unavailable. You can open your email app directly below.",
        mailtoFallback: buildMailtoUrl(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 py-24 lg:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-700/20 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs tracking-[0.22em] text-cyan-400">
          05 // ESTABLISH CONNECTION
        </p>
        <h2 className="mt-4 max-w-4xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
          {contact.headline}
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-slate-400 sm:text-base">
          {contact.subtext}
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels + Resume */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${contact.email}`}
              className="nexus-glass flex items-center gap-4 p-5 transition-colors hover:border-cyan-400/60"
            >
              <Mail className="h-5 w-5 text-cyan-400" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  Direct Email
                </span>
                <span className="text-sm font-medium text-white">
                  {contact.email}
                </span>
              </div>
            </a>

            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nexus-glass flex items-center gap-4 p-5 transition-colors hover:border-cyan-400/60"
            >
              <Linkedin className="h-5 w-5 text-violet-400" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  LinkedIn
                </span>
                <span className="text-sm font-medium text-white">
                  Connect on LinkedIn
                </span>
              </div>
            </a>

            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nexus-glass flex items-center gap-4 p-5 transition-colors hover:border-cyan-400/60"
            >
              <Github className="h-5 w-5 text-slate-200" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  GitHub
                </span>
                <span className="text-sm font-medium text-white">
                  @adhirathanil2006-ui
                </span>
              </div>
            </a>

            {contact.resumeUrl ? (
              <MagneticButton
                href={contact.resumeUrl}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 border border-violet-500/50 bg-violet-600/20 px-5 py-3 font-mono text-xs uppercase tracking-widest text-violet-200 hover:border-cyan-400"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
            ) : (
              <div className="border border-white/10 bg-white/[0.02] p-4 font-mono text-[11px] text-slate-400">
                <span className="block text-slate-200">
                  Resume PDF: Placeholder
                </span>
                Add your PDF to <code className="text-cyan-300">public/</code>{" "}
                and set <code className="text-cyan-300">resumeUrl</code> in{" "}
                <code className="text-cyan-300">src/config/portfolio.ts</code>.
              </div>
            )}
          </div>

          {/* Validated Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="nexus-glass space-y-5 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="nx-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  Name
                </label>
                <input
                  id="nx-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-white/10 bg-[#05050a] px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="nx-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  Email
                </label>
                <input
                  id="nx-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full border border-white/10 bg-[#05050a] px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="nx-subject"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
              >
                Subject
              </label>
              <input
                id="nx-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship / Collaboration / Project"
                className="w-full border border-white/10 bg-[#05050a] px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="nx-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
              >
                Message
              </label>
              <textarea
                id="nx-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about what we can build..."
                className="w-full resize-y border border-white/10 bg-[#05050a] px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <MagneticButton
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 border border-cyan-400/60 bg-gradient-to-r from-violet-600 to-cyan-600 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              <span>{submitting ? "Transmitting..." : "Send Transmission"}</span>
            </MagneticButton>

            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 border p-3.5 text-xs ${
                  feedback.type === "success"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : "border-rose-500/40 bg-rose-500/10 text-rose-300"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <div className="space-y-2">
                  <span className="block">{feedback.text}</span>
                  {feedback.mailtoFallback && (
                    <a
                      href={feedback.mailtoFallback}
                      className="inline-block border border-cyan-400/50 bg-cyan-500/15 px-3 py-1.5 font-mono text-[11px] text-cyan-200 hover:bg-cyan-500/25"
                    >
                      Open in Email App ({contact.email}) &rarr;
                    </a>
                  )}
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
