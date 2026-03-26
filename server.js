import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import { buildPrompt } from "./prompt.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ✅ HEALTH CHECK (test in browser)
app.get("/", (req, res) => {
  res.send("🚀 MEM AI running");
});

// ✅ MAIN GENERATE ROUTE (COPY + DESIGN + HTML)
app.post("/generate", async (req, res) => {
  try {
    const { brand, product, audience, tone, emailType } = req.body;

    // basic validation
    if (!brand || !product) {
      return res.status(400).json({
        error: "Missing brand or product"
      });
    }

    const prompt = buildPrompt({
      brand,
      product,
      audience,
      tone,
      emailType,
    });

    const response = await client.chat.completions.create({
      model: "gpt-4.1",
      messages: [
        {
          role: "system",
          content: "You are a world-class ecommerce email marketer."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.85,
    });

    const output = response.choices[0].message.content;

    res.json({
      success: true,
      output
    });

  } catch (error) {
    console.error("❌ GENERATE ERROR:", error);

    res.status(500).json({
      success: false,
      error: "Failed to generate email"
    });
  }
});

// ✅ REGENERATE SINGLE SECTION (OPTIONAL BUT USEFUL)
app.post("/regenerate", async (req, res) => {
  try {
    const { section, context } = req.body;

    if (!section) {
      return res.status(400).json({
        error: "Missing section"
      });
    }

    const response = await client.chat.completions.create({
      model: "gpt-4.1",
      messages: [
        {
          role: "system",
          content: "You are an expert email copywriter."
        },
        {
          role: "user",
          content: `
Rewrite ONLY this section:

${section}

Context:
${context}

Rules:
- Keep it high converting
- Keep tone consistent
- Return only the rewritten text
`
        }
      ],
      temperature: 0.8,
    });

    const text = response.choices[0].message.content.trim();

    res.json({
      success: true,
      text
    });

  } catch (error) {
    console.error("❌ REGENERATE ERROR:", error);

    res.status(500).json({
      success: false,
      text: "Error regenerating"
    });
  }
});

// ✅ START SERVER
const PORT = 4001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});