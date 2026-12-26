import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {
  PORTFOLIO_SYSTEM_PROMPT,
  buildGroundedFallback,
} from "./portfolioContext.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(
      process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY
    ),
    contactConfigured: Boolean(process.env.CONTACT_WEBHOOK_URL),
  });
});

function writeSse(res, data) {
  res.write(`data: ${JSON.stringify(data)}\n\n`);
}

async function streamTextChunks(res, text, mode) {
  const words = text.split(/(\s+)/);
  for (const chunk of words) {
    writeSse(res, { token: chunk, mode });
    await new Promise((r) => setTimeout(r, 18));
  }
}

async function callGemini(messages) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = messages.slice(-8).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: PORTFOLIO_SYSTEM_PROMPT }] },
      contents,
      generationConfig: { temperature: 0.4, maxOutputTokens: 450 },
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini API returned ${response.status}`);
  }

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!reply) throw new Error("Empty Gemini response");
  return reply;
}

async function callOpenAI(messages) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      max_tokens: 450,
      messages: [
        { role: "system", content: PORTFOLIO_SYSTEM_PROMPT },
        ...messages.slice(-8),
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API returned ${response.status}`);
  }

  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content;
  if (!reply) throw new Error("Empty OpenAI response");
  return reply;
}

app.post("/api/chat", async (req, res) => {
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const lastUser = [...messages].reverse().find((m) => m.role === "user");

  if (!lastUser?.content) {
    writeSse(res, { error: "Please enter a question." });
    res.write("data: [DONE]\n\n");
    res.end();
    return;
  }

  const provider = (process.env.AI_PROVIDER || "gemini").toLowerCase();
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);

  try {
    let reply = null;
    if (provider === "openai" && hasOpenAI) {
      reply = await callOpenAI(messages);
    } else if (hasGemini) {
      reply = await callGemini(messages);
    } else if (hasOpenAI) {
      reply = await callOpenAI(messages);
    }

    if (reply) {
      await streamTextChunks(res, reply, "live");
    } else {
      const fallback = buildGroundedFallback(lastUser.content);
      await streamTextChunks(res, fallback, "fallback");
    }
  } catch (err) {
    const fallback = buildGroundedFallback(lastUser.content);
    writeSse(res, {
      error: `Live LLM unavailable (${err.message}). Showing grounded local fallback.`,
    });
    await streamTextChunks(res, fallback, "fallback");
  }

  res.write("data: [DONE]\n\n");
  res.end();
});

app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof subject !== "string" ||
    !subject.trim() ||
    typeof message !== "string" ||
    !message.trim()
  ) {
    return res.status(400).json({
      ok: false,
      error: "Invalid input. Name, valid email, subject, and message are required.",
    });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return res.status(503).json({
      ok: false,
      error:
        "Contact webhook is not configured yet (set CONTACT_WEBHOOK_URL in .env). Please use the direct email link.",
    });
  }

  try {
    const relay = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      }),
    });

    if (!relay.ok) {
      return res.status(502).json({
        ok: false,
        error: `Upstream contact relay returned HTTP ${relay.status}.`,
      });
    }

    return res.json({
      ok: true,
      message: "Transmission delivered successfully.",
    });
  } catch {
    return res.status(502).json({
      ok: false,
      error: "Failed to reach the configured contact webhook.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`NEXUS backend listening on http://localhost:${PORT}`);
});
