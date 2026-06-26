import { Link } from "wouter";
import { ArrowLeft, ChevronDown } from "lucide-react";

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
    a: "Messages you enter are sent to the AI to generate a response and are not stored by Toneflow. However, they are processed by the AI provider. Avoid entering sensitive personal information.",
  },
];

export default function ChatPage() {
  return (
    <main className="min-h-[100dvh] px-6 py-12 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}></div>
      
      <div className="w-full max-w-lg mx-auto flex flex-col relative z-10">

        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 w-fit font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <h1 className="text-4xl font-medium text-foreground tracking-tight mb-3">
          Help & FAQ
        </h1>
        <p className="text-muted-foreground text-base mb-10">
          Learn how Toneflow works and how it can help you.
        </p>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq, i) => (
            <details
              key={i}
              className="group bg-card border border-border rounded-2xl shadow-sm [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-center justify-between cursor-pointer p-6 font-medium text-foreground text-base">
                {faq.q}
                <span className="ml-4 shrink-0 transition-transform duration-300 group-open:-rotate-180 bg-muted/50 p-1.5 rounded-full">
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </span>
              </summary>
              <div className="px-6 pb-6 pt-0 text-muted-foreground leading-relaxed text-base">
                <div className="h-px w-full bg-border mb-4"></div>
                {faq.a}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-8 bg-primary/5 border border-primary/10 rounded-3xl p-8 text-center">
          <p className="text-foreground text-base font-medium mb-2">Still have questions?</p>
          <p className="text-muted-foreground text-sm">
            This app is a work in progress. More features and improvements are coming.
          </p>
        </div>

      </div>
    </main>
  );
}
