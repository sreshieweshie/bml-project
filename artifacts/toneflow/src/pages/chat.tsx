import { Link } from "wouter";

const FAQS = [
  {
    q: "What is Toneflow?",
    a: "Toneflow is an app designed to help autistic people navigate social communication. You can use it to understand the tone and meaning of messages you receive, or practice real conversations in a safe space.",
  },
  {
    q: "How does 'Check a Message' work?",
    a: "You paste any text message — a text from a friend, an email from a coworker, anything — and the AI breaks down the tone, what the person most likely means, and any parts that might be easy to misread.",
  },
  {
    q: "What is 'Practice a Conversation'?",
    a: "You pick a real-life scenario, like ordering food or meeting someone new, and have a back-and-forth conversation with the AI playing the other person. After each exchange, you get a short note explaining what went well or what to be aware of.",
  },
  {
    q: "Is this a replacement for therapy or professional support?",
    a: "No. Toneflow is a practice and understanding tool, not a clinical service. If you're looking for professional support, a therapist or counselor who specializes in autism can be a great resource.",
  },
  {
    q: "Can I trust the AI's explanations?",
    a: "The AI is helpful but not perfect. It gives its best interpretation based on the words in the message, but tone is sometimes genuinely ambiguous — even for neurotypical people. When something feels off, it's always okay to ask the person directly.",
  },
  {
    q: "Is my data private?",
    a: "Messages you enter are sent to the AI to generate a response and are not stored by Toneflow. However, they are processed by the AI provider (Groq). Avoid entering sensitive personal information.",
  },
];

export default function ChatPage() {
  return (
    <main className="min-h-screen px-6 py-12 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50">
      <div className="w-full max-w-lg mx-auto flex flex-col">

        <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-600 transition mb-8 w-fit">
          ← Back
        </Link>

        <h1 className="text-3xl font-semibold text-zinc-900 tracking-tight">
          Help & FAQ
        </h1>
        <p className="mt-2 text-zinc-500 text-sm">
          Common questions about Toneflow.
        </p>

        <div className="mt-8 flex flex-col gap-4">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white/70 backdrop-blur border border-white rounded-2xl p-5 shadow-sm"
            >
              <p className="text-zinc-800 text-sm font-semibold mb-2">{faq.q}</p>
              <p className="text-zinc-600 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white/70 backdrop-blur border border-white rounded-2xl p-5 shadow-sm">
          <p className="text-zinc-800 text-sm font-semibold mb-1">Still have questions?</p>
          <p className="text-zinc-500 text-sm">
            This app is a work in progress. More features and improvements are coming.
          </p>
        </div>

      </div>
    </main>
  );
}
