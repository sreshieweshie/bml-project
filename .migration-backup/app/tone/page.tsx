"use client";

import { useState } from "react";
import Link from "next/link";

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
    <main className="min-h-screen px-6 py-12 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50">
      <div className="w-full max-w-lg mx-auto flex flex-col">

        {/* Back link */}
        <Link
          href="/"
          className="text-sm text-zinc-400 hover:text-zinc-600 transition mb-8 w-fit"
        >
          ← Back
        </Link>

        {/* Header */}
        <h1 className="text-3xl font-semibold text-zinc-900 tracking-tight">
          Check a Message
        </h1>
        <p className="mt-2 text-zinc-500 text-sm max-w-sm">
          Paste any message below and get a clear explanation of its tone and meaning.
        </p>

        {/* Input card */}
        <div className="mt-8 bg-white/70 backdrop-blur border border-white rounded-2xl p-5 shadow-sm">
          <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">
            Message to analyze
          </label>
          <textarea
            className="w-full resize-none rounded-xl bg-white/80 border border-zinc-200 text-zinc-800 placeholder:text-zinc-300 text-sm p-3 focus:outline-none focus:ring-2 focus:ring-sky-300 transition"
            rows={5}
            placeholder="Paste the message here…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <p className="text-xs text-zinc-300 mt-2 mb-4">
            Tip: Press Cmd+Enter to analyze
          </p>

          <button
            onClick={analyzeMessage}
            disabled={loading || !message.trim()}
            className="w-full rounded-xl py-3 font-medium text-white text-sm shadow-sm transition
              bg-gradient-to-r from-sky-500 to-blue-500
              hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? "Analyzing…" : "Analyze tone"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-4 rounded-xl bg-red-50 border border-red-100 text-red-500 text-sm px-4 py-3">
            {error}
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-6 flex flex-col gap-4">

            {/* Tone badge */}
            <div className="bg-white/70 backdrop-blur border border-white rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">
                Overall tone
              </p>
              <p className="text-zinc-800 text-base font-medium">{result.tone}</p>
            </div>

            {/* Meaning */}
            <div className="bg-white/70 backdrop-blur border border-white rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">
                What they likely mean
              </p>
              <p className="text-zinc-700 text-sm leading-relaxed">{result.meaning}</p>
            </div>

            {/* Nuances */}
            {result.nuances && (
              <div className="bg-white/70 backdrop-blur border border-white rounded-2xl p-5 shadow-sm">
                <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">
                  Things to be aware of
                </p>
                <p className="text-zinc-700 text-sm leading-relaxed">{result.nuances}</p>
              </div>
            )}

            {/* Try another */}
            <button
              onClick={() => {
                setMessage("");
                setResult(null);
              }}
              className="mt-2 w-full rounded-xl py-3 font-medium text-zinc-600 text-sm bg-white/70 backdrop-blur border border-white shadow-sm hover:bg-white transition"
            >
              Check another message
            </button>
          </div>
        )}
      </div>
    </main>
  );
}