"use client";

import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Loader2, Info, Lightbulb, AlertTriangle, MessageSquareText } from "lucide-react";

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
      const res = await fetch("/api/tone", {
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
    <main className="min-h-[100dvh] px-6 py-12 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}></div>
      <div className="w-full max-w-lg mx-auto flex flex-col relative z-10">

        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 w-fit font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <h1 className="text-4xl font-medium text-foreground tracking-tight mb-3">
          Check a Message
        </h1>
        <p className="text-muted-foreground text-base max-w-sm mb-10">
          Paste any message below to get a gentle, clear breakdown of its tone and meaning.
        </p>

        <div className="bg-card rounded-3xl border border-border shadow-sm p-6 mb-6">
          <label className="block text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <MessageSquareText className="w-4 h-4 text-primary" />
            The message
          </label>
          <textarea
            className="w-full resize-none rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground text-base p-4 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all duration-300"
            rows={5}
            placeholder="Paste the message here…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
              <kbd className="font-sans px-1.5 py-0.5 bg-muted rounded border border-border">⌘</kbd> + <kbd className="font-sans px-1.5 py-0.5 bg-muted rounded border border-border">Enter</kbd> to analyze
            </span>
            <button
              onClick={analyzeMessage}
              disabled={loading || !message.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-medium text-primary-foreground text-sm shadow-sm transition-all duration-300 bg-primary hover:bg-primary/90 focus:ring-2 focus:ring-primary/40 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? "Analyzing…" : "Analyze Tone"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive text-sm px-5 py-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div className="flex flex-col gap-4 animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="bg-card rounded-3xl border border-border shadow-sm p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                <Info className="w-24 h-24" />
              </div>
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
                Overall tone
              </p>
              <p className="text-foreground text-xl font-medium">{result.tone}</p>
            </div>

            <div className="bg-card rounded-3xl border border-border shadow-sm p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                <Lightbulb className="w-24 h-24" />
              </div>
              <p className="text-xs font-semibold text-chart-2 uppercase tracking-wider mb-3 flex items-center gap-2">
                What they likely mean
              </p>
              <p className="text-foreground text-base leading-relaxed">{result.meaning}</p>
            </div>

            {result.nuances && (
              <div className="bg-card rounded-3xl border border-border shadow-sm p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                  <AlertTriangle className="w-24 h-24" />
                </div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                  Things to be aware of
                </p>
                <p className="text-muted-foreground text-base leading-relaxed">{result.nuances}</p>
              </div>
            )}

            <button
              onClick={() => {
                setMessage("");
                setResult(null);
              }}
              className="mt-4 w-full rounded-2xl py-4 font-medium text-foreground text-sm bg-transparent hover:bg-muted/50 transition-colors duration-300"
            >
              Check another message
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
