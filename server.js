require("dotenv").config();
const path = require("path");
const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/generate-email", async (req, res) => {
  try {
    const { tone, purpose, details } = req.body;

    if (!tone || !purpose || !details) {
      return res.status(400).json({
        error: "Missing required fields: tone, purpose, details",
      });
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return res.status(500).json({
        error: "OPENROUTER_API_KEY is not configured on the server.",
      });
    }

    const prompt = `Write a complete, ready-to-send email.

Tone: ${tone}
Purpose: ${purpose}
User details/context: ${details}

Requirements:
- Return only the email content.
- Include a clear subject line in this format: Subject: ...
- Keep it concise and professional.
- Add placeholders like [Your Name] only if details are missing.`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
        temperature: 0.7,
        max_tokens: 500,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorPayload = await response.text();
      return res.status(500).json({
        error: "OpenRouter request failed.",
        details: errorPayload,
      });
    }

    const payload = await response.json();
    const emailText = payload?.choices?.[0]?.message?.content || "No email content generated.";

    return res.json({ email: emailText });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to generate email.",
      details: error?.message || "Unknown error",
    });
  }
});

app.listen(port, () => {
  console.log(`Smart Email Generator running at http://localhost:${port}`);
});
