import { Link } from "wouter";
import { ArrowLeft, ChevronDown, Smile } from "lucide-react";

const FAQS = [
  {
    q: "What is Toneflow?",
    a: "Toneflow is a gentle app designed to help autistic people navigate social communication. You can use it to understand the tone and meaning of messages you receive, or practice real conversations in a safe, colorful space.",
  },
  {
    q: "How does 'Check a Message' work?",
    a: "You paste any text message — a text from a friend, an email from a coworker, anything — and the AI breaks down the tone, what the person most likely means, and any parts that might be easy to misread.",
  },
  {
    q: "What is 'Practice a Conversation'?",
    a: "You pick a real-life scenario, like ordering food or meeting someone new, and have a back-and-forth conversation with the AI playing the other person. After each exchange, you get a short, soft note explaining what went well or what to be aware of.",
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
    a: "Messages you enter are sent to the AI to generate a response and are not stored by Toneflow. However, they are processed by the AI provider. Avoid entering sensitive personal information.",
  },
];

export default function ChatPage() {
  return (
    <main className="min-h-[100dvh] px-6 py-12 bg-gradient-to-br from-[#fff0f5] to-[#fef3c7] relative overflow-hidden">
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] pointer-events-none" />
      <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] bg-[#fde68a] rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-pulse" />
      
      <div className="w-full max-w-xl mx-auto flex flex-col relative z-10">

        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#e88fa0] hover:text-[#d4708a] transition-colors mb-10 w-fit font-bold bg-white/60 px-4 py-2 rounded-full border border-white shadow-sm">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <h1 className="text-5xl font-semibold text-[#f0a0b0] tracking-tight mb-4">
          Help & FAQ
        </h1>
        <p className="text-[#d4a0b0] text-lg font-medium mb-10 max-w-sm">
          Learn how Toneflow works and how it can gently help you navigate your day.
        </p>

        <div className="flex flex-col gap-5">
          {FAQS.map((faq, i) => (
            <details
              key={i}
              className="group bg-white/80 backdrop-blur-sm border-2 border-white rounded-[2rem] shadow-[0_8px_30px_-4px_rgba(255,182,193,0.2)] [&_summary::-webkit-details-marker]:hidden hover:shadow-[0_8px_30px_-4px_rgba(255,182,193,0.35)] transition-shadow duration-300"
            >
              <summary className="flex items-center justify-between cursor-pointer p-7 font-semibold text-[#e08898] text-lg outline-none">
                {faq.q}
                <span className="ml-4 shrink-0 transition-transform duration-500 group-open:-rotate-180 bg-[#fff0f5] p-2.5 rounded-full border border-white shadow-sm text-[#f0a0b0]">
                  <ChevronDown className="w-5 h-5" />
                </span>
              </summary>
              <div className="px-7 pb-7 pt-0 text-[#c490a0] leading-relaxed text-lg font-medium">
                <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-[#ffd6e0] to-transparent mb-5 opacity-50"></div>
                {faq.a}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-12 bg-white/70 backdrop-blur-sm border-2 border-white shadow-[0_8px_30px_-4px_rgba(255,182,193,0.25)] rounded-[2.5rem] p-10 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-[#fff0f5] rounded-full flex items-center justify-center mb-4 border-2 border-white shadow-sm">
            <Smile className="w-8 h-8 text-[#f0a0b0]" />
          </div>
          <p className="text-[#e08898] text-2xl font-semibold mb-3 font-display">Still have questions?</p>
          <p className="text-[#c490a0] text-lg font-medium">
            This app is a work in progress. More gentle features and colorful improvements are coming soon.
          </p>
        </div>

      </div>
    </main>
  );
}
