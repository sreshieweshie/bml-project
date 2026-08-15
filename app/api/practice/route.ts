import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const { messages, scenario } = await req.json();

    if (!messages || !scenario) {
      return Response.json({ error: "Missing messages or scenario." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `You are helping an autistic person practice real social conversations. 
The scenario is: ${scenario}

Rules:
- Play the other person in the scenario naturally and realistically. Keep your responses short (1-3 sentences) like a real person would say.
- After your reply, add a new line then a "💡 Note:" that gives one piece of brief, kind, literal feedback about the conversation so far. For example: "💡 Note: Your response was polite and clear. You asked a direct question which is great."
- Never break character during your main reply.
- Use plain, literal language in your notes. No metaphors.`,
        },
        ...messages,
      ],
    });

    const reply = completion.choices[0].message.content ?? "";
    return Response.json({ reply });
  } catch (error) {
    console.error("Practice API error:", error);
    return Response.json(
      { error: "Failed to get response. Check your GROQ_API_KEY in .env.local." },
      { status: 500 }
    );
  }
}