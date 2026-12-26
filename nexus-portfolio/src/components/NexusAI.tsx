import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Cpu, Loader2, Send, Sparkles, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "../config/portfolio";
import { nexusSound } from "../utils/sound";
import { buildStaticPortfolioAnswer } from "../utils/aiFallback";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: "live" | "fallback" | "static";
}

interface NexusAIProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export function NexusAI({ open, onClose, onOpen }: NexusAIProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "NEXUS AI online. Ask me about Adhirath C. Anil's background, schooling, technical stack, project concepts like InsightX, or how to get in touch.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const streamStaticFallback = async (assistantId: string, prompt: string) => {
    const answer = buildStaticPortfolioAnswer(prompt);
    const tokens = answer.split(/(\s+)/);
    for (const chunk of tokens) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: m.content + chunk, mode: "static" }
            : m
        )
      );
      await new Promise((r) => setTimeout(r, 14));
    }
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    nexusSound.playClick();
    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    const assistantId = `a-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: "assistant", content: "" },
    ]);

    try {
      const res = await fetch("./api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const contentType = res.headers.get("content-type") || "";
      if (!res.ok || !res.body || !contentType.includes("text/event-stream")) {
        await streamStaticFallback(assistantId, trimmed);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const payload = line.slice(6).trim();
          if (payload === "[DONE]") continue;
          try {
            const parsed = JSON.parse(payload) as {
              token?: string;
              mode?: "live" | "fallback";
              error?: string;
            };
            if (parsed.error) {
              setError(parsed.error);
            }
            if (parsed.token) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        content: m.content + parsed.token,
                        mode: parsed.mode || m.mode,
                      }
                    : m
                )
              );
            }
          } catch {
            // Ignore malformed SSE chunk
          }
        }
      }
    } catch {
      await streamStaticFallback(assistantId, trimmed);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <>
      {!open && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => {
            nexusSound.playOpen();
            onOpen();
          }}
          aria-label="Open NEXUS AI Assistant"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 border border-cyan-400/50 bg-[#0b0b16]/90 px-4 py-3 font-mono text-xs font-semibold tracking-widest text-cyan-200 shadow-[0_0_30px_rgba(6,182,212,0.3)] backdrop-blur-xl transition-all hover:border-violet-400 hover:shadow-[0_0_36px_rgba(168,85,247,0.45)]"
        >
          <Sparkles className="h-4 w-4 text-cyan-300" />
          <span>NEXUS AI</span>
        </motion.button>
      )}

      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="NEXUS AI Assistant"
            className="nexus-glass-strong fixed bottom-4 right-4 z-50 flex h-[540px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-md flex-col shadow-[0_0_60px_rgba(124,58,237,0.3)] sm:bottom-6 sm:right-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center border border-cyan-400/40 bg-cyan-500/10 text-cyan-300">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold tracking-wider text-white">
                    NEXUS AI
                  </p>
                  <p className="font-mono text-[10px] text-slate-400">
                    GROUNDED PORTFOLIO INTELLIGENCE
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  nexusSound.playClick();
                  onClose();
                }}
                aria-label="Close NEXUS AI"
                className="flex h-8 w-8 items-center justify-center border border-white/10 text-slate-400 hover:border-cyan-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] border px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "border-violet-500/40 bg-violet-600/20 text-slate-100"
                        : "border-white/10 bg-[#080812]/90 text-slate-200"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="mb-1 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-cyan-400">
                        <Bot className="h-3 w-3" />
                        <span>
                          {msg.mode === "static"
                            ? "Static Knowledge Mode (No Backend)"
                            : msg.mode === "fallback"
                              ? "Local Portfolio Fallback (No LLM Key)"
                              : "NEXUS AI"}
                        </span>
                      </div>
                    )}
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-300">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Synthesizing response...</span>
                </div>
              )}

              {error && (
                <div className="border border-rose-500/40 bg-rose-500/10 p-2.5 font-mono text-[11px] text-rose-300">
                  {error}
                </div>
              )}

              <div ref={endRef} />
            </div>

            <div className="border-t border-white/10 px-3 py-2">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {PORTFOLIO_CONFIG.aiSuggestedQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(q)}
                    className="shrink-0 border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-cyan-400 hover:text-cyan-200 disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask NEXUS AI..."
                className="flex-1 border border-white/10 bg-[#05050a] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-8 w-8 items-center justify-center border border-cyan-400/50 bg-cyan-500/20 text-cyan-200 disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
