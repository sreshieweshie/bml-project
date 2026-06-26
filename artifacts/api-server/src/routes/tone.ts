import { Router } from "express";
import Groq from "groq-sdk";

const router = Router();

router.post("/tone", async (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== "string") {
    res.status(400).json({ error: "No message provided." });
    return;
  }

  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `You help autistic people understand the tone and meaning of messages they receive.
When given a message, respond ONLY with a JSON object in this exact shape:
{
  "tone": "a short label for the overall tone, e.g. Friendly, Sarcastic, Frustrated, Neutral, Passive-aggressive, Concerned",
  "meaning": "2-3 sentences explaining literally what the person most likely means. Be direct and clear. Avoid figurative language.",
  "nuances": "1-2 sentences about anything that could be misread, any hidden subtext, or phrases with double meanings. Leave this empty string if there are none."
}
Return only the JSON. No extra text, no markdown fences.`,
        },
        {
          role: "user",
          content: `Analyze this message: "${message}"`,
        },
      ],
    });

    const raw = completion.choices[0].message.content ?? "";

    try {
      const result = JSON.parse(raw);
      res.json({ result });
    } catch {
      res.json({
        result: {
          tone: "Unknown",
          meaning: raw,
          nuances: "",
        },
      });
    }
  } catch (error) {
    req.log.error({ err: error }, "Tone API error");
    res.status(500).json({ error: "Failed to get response. Check your GROQ_API_KEY." });
  }
});

export default router;
