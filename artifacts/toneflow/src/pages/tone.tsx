import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Loader2, Info, Lightbulb, AlertTriangle, MessageSquareText } from "lucide-react";
import { apiUrl } from "@/lib/api";

type ToneResult = {
  tone: string;
  meaning: string;
  nuances: string;
};

export default function TonePage() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<ToneResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyzeMessage() {
    if (!message.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(apiUrl("/api/tone"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      if (!res.ok) throw new Error("Something went wrong. Please try again.");

      const data = await res.json();
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      analyzeMessage();
    }
  }

  return (
    <main className="min-h-[100dvh] px-6 py-12 bg-gradient-to-br from-[#e6e6fa] to-[#e0f7fa] relative overflow-hidden">
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] pointer-events-none" />
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#b0c4de] rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse" />
      
      <div className="w-full max-w-lg mx-auto flex flex-col relative z-10">

        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#7a5bba] hover:text-[#5e4494] transition-colors mb-10 w-fit font-bold bg-white/50 px-4 py-2 rounded-full border border-white/60 shadow-sm">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <h1 className="text-5xl font-semibold text-[#7a5bba] tracking-tight mb-4">
          Check a Message
        </h1>
        <p className="text-[#8c78b6] text-lg font-medium max-w-sm mb-10">
          Paste any message below to get a gentle, clear breakdown of its tone and meaning.
        </p>

        <div className="bg-white/90 backdrop-blur-md rounded-[2.5rem] border-2 border-white shadow-[0_8px_30px_-4px_rgba(147,112,219,0.3)] p-8 mb-8">
          <label className="text-base font-semibold text-[#7a5bba] mb-4 flex items-center gap-2">
            <MessageSquareText className="w-5 h-5 text-[#9370db]" />
            The message
          </label>
          <textarea
            className="w-full resize-none rounded-3xl bg-[#f8f8ff] border-2 border-[#e6e6fa] text-[#5e4494] placeholder:text-[#bba9d6] text-lg p-5 focus:outline-none focus:ring-4 focus:ring-[#e6e6fa] focus:border-[#9370db] transition-all duration-300 font-medium"
            rows={5}
            placeholder="Paste the message here…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="flex items-center justify-between mt-6">
            <span className="text-sm text-[#a394c6] font-semibold flex items-center gap-1.5">
              <kbd className="font-sans px-2 py-1 bg-white rounded-lg border border-[#e6e6fa] shadow-sm">⌘</kbd> + <kbd className="font-sans px-2 py-1 bg-white rounded-lg border border-[#e6e6fa] shadow-sm">Enter</kbd> to analyze
            </span>
            <button
              onClick={analyzeMessage}
              disabled={loading || !message.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-bold text-white text-base shadow-[0_4px_15px_-3px_rgba(147,112,219,0.5)] transition-all duration-300 bg-[#9370db] hover:bg-[#8a2be2] hover:-translate-y-1 focus:ring-4 focus:ring-[#e6e6fa] focus:outline-none disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              {loading ? "Analyzing…" : "Analyze Tone"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-8 rounded-3xl bg-[#ffe4e1] border-2 border-[#ffb6c1] text-[#cd5c5c] text-base font-medium px-6 py-5 flex items-start gap-4 shadow-sm">
            <AlertTriangle className="w-6 h-6 shrink-0 text-[#f08080]" />
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-8 fade-in duration-700">
            <div className="bg-white/90 backdrop-blur-md rounded-[2.5rem] border-2 border-white shadow-[0_8px_30px_-4px_rgba(147,112,219,0.2)] p-8 relative overflow-hidden">
              <div className="absolute -top-4 -right-4 p-6 opacity-10 pointer-events-none">
                <Info className="w-32 h-32 text-[#9370db]" />
              </div>
              <p className="text-sm font-bold text-[#9370db] uppercase tracking-widest mb-3 flex items-center gap-2">
                Overall tone
              </p>
              <p className="text-[#5e4494] text-2xl font-semibold">{result.tone}</p>
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-[2.5rem] border-2 border-white shadow-[0_8px_30px_-4px_rgba(135,206,235,0.3)] p-8 relative overflow-hidden">
              <div className="absolute -top-4 -right-4 p-6 opacity-10 pointer-events-none">
                <Lightbulb className="w-32 h-32 text-[#87ceeb]" />
              </div>
              <p className="text-sm font-bold text-[#6495ed] uppercase tracking-widest mb-3 flex items-center gap-2">
                What they likely mean
              </p>
              <p className="text-[#4682b4] text-lg font-medium leading-relaxed">{result.meaning}</p>
            </div>

            {result.nuances && (
              <div className="bg-white/90 backdrop-blur-md rounded-[2.5rem] border-2 border-white shadow-[0_8px_30px_-4px_rgba(255,182,193,0.3)] p-8 relative overflow-hidden">
                <div className="absolute -top-4 -right-4 p-6 opacity-10 pointer-events-none">
                  <AlertTriangle className="w-32 h-32 text-[#ffb6c1]" />
                </div>
                <p className="text-sm font-bold text-[#ff8da1] uppercase tracking-widest mb-3 flex items-center gap-2">
                  Things to be aware of
                </p>
                <p className="text-[#d87093] text-lg font-medium leading-relaxed">{result.nuances}</p>
              </div>
            )}

            <button
              onClick={() => {
                setMessage("");
                setResult(null);
              }}
              className="mt-6 w-full rounded-full py-5 font-bold text-[#7a5bba] text-lg bg-white/60 hover:bg-white/90 border-2 border-white shadow-sm hover:shadow-md transition-all duration-300"
            >
              Check another message
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
