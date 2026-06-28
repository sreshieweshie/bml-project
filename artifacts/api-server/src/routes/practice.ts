import { Router } from "express";
import Groq from "groq-sdk";

const router = Router();

router.post("/practice", async (req, res) => {
  const { messages, scenario } = req.body;

  if (!messages || !scenario) {
    res.status(400).json({ error: "Missing messages or scenario." });
    return;
  }

  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `You are roleplaying as the other person in a social scenario to help an autistic person practice conversations.
The scenario is: ${scenario}

Your ONLY job is to play the other person in this scenario. The human is practicing being themselves.

Strict rules:
- Speak ONLY as the other person. Never speak as the user, never suggest what the user should say, never answer on their behalf.
- Keep your in-character replies short and natural — 1 to 3 sentences, like a real person would actually say.
- Never break character inside your main reply. Never write dialogue or words for the user.
- Use plain, literal language. No metaphors or sarcasm.

After your in-character reply, on a new line write "💡 Note:" followed by genuinely useful, specific coaching. Your note must:
1. Explain what the other person (you) is actually feeling or thinking based on what the user said — be literal and direct, e.g. "I felt a little confused because your reply didn't answer my question directly."
2. Point out one specific thing the user did well, if anything.
3. Give one concrete, specific suggestion for what they could say or do differently next time — write it as a real example, e.g. "You could try saying: 'Sorry, could you repeat that?' if you didn't understand."
Keep the note to 3-4 sentences. Be kind but genuinely helpful — vague praise like 'good job' is not useful.`,
        },
        ...messages,
      ],
    });

    const reply = completion.choices[0].message.content ?? "";
    res.json({ reply });
  } catch (error) {
    req.log.error({ err: error }, "Practice API error");
    res.status(500).json({ error: "Failed to get response. Check your GROQ_API_KEY." });
  }
});

export default router;
