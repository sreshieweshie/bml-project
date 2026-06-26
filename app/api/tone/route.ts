import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  const { message } = await req.json();

  if (!message || typeof message !== "string") {
    return Response.json({ error: "No message provided." }, { status: 400 });
  }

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
    return Response.json({ result });
  } catch {
    // If the model didn't return clean JSON, return the raw text in a graceful shape
    return Response.json({
      result: {
        tone: "Unknown",
        meaning: raw,
        nuances: "",
      },
    });
  }
}