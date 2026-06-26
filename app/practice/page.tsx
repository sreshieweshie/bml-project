"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

type Message = { role: "user" | "assistant"; content: string };

const SCENARIOS = [
  "Ordering food at a restaurant",
  "Talking to a cashier at a store",
  "Meeting someone new at a social event",
  "Calling to schedule a doctor's appointment",
  "Asking a coworker for help with something",
  "Responding when someone gives you a compliment",
  "Telling a friend you can't make it to their event",
];

function splitReplyAndNote(content: string): { reply: string; note: string } {
  const noteIndex = content.indexOf("💡 Note:");
  if (noteIndex === -1) return { reply: content.trim(), note: "" };
  return {
    reply: content.slice(0, noteIndex).trim(),
    note: content.slice(noteIndex).trim(),
  };
}

export default function PracticePage() {
  const [scenario, setScenario] = useState("");
  const [customScenario, setCustomScenario] = useState("");
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const activeScenario = scenario === "custom" ? customScenario : scenario;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function startScenario() {
    if (!activeScenario.trim()) return;
    setStarted(true);
    setMessages([]);
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario: activeScenario,
          messages: [
            {
              role: "user",
              content: `Start the scenario. You go first as the other person. Set the scene briefly then say your opening line.`,
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setMessages([{ role: "assistant", content: data.reply }]);
    } catch {
      setError("Could not reach the server.");
    } finally {
      setLoading(false);
    }
  }

  async function sendMessage() {
    if (!input.trim() || loading) return;
    const userMessage: Message = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenario: activeScenario, messages: updatedMessages }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setMessages([...updatedMessages, { role: "assistant", content: data.reply }]);
    } catch {
      setError("Could not reach the server.");
    } finally {
      setLoading(false);
    }
  }

  function restart() {
    setStarted(false);
    setMessages([]);
    setInput("");
    setError("");
    setScenario("");
    setCustomScenario("");
  }

  const selectedStyle = "w-full text-left rounded-2xl px-5 py-4 text-sm font-medium shadow-sm border-transparent text-white" as const;
  const unselectedStyle = "w-full text-left rounded-2xl px-5 py-4 text-sm font-medium shadow-sm border border-white bg-white text-zinc-700 hover:bg-white/90 transition" as const;

  if (!started) {
    return (
      <main className="min-h-screen px-6 py-12 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50">
        <div className="w-full max-w-lg mx-auto flex flex-col">
          <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-600 transition mb-8 w-fit">
            ← Back
          </Link>

          <h1 className="text-3xl font-semibold text-zinc-900 tracking-tight">
            Practice a Conversation
          </h1>
          <p className="mt-2 text-zinc-500 text-sm">
            Choose a scenario and practice what you'd say. The AI plays the other person and gives you gentle feedback.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {SCENARIOS.map((s) => (
              <button
                key={s}
                onClick={() => setScenario(s)}
                style={scenario === s ? { background: "linear-gradient(to right, #34d399, #14b8a6)" } : {}}
                className={scenario === s ? selectedStyle : unselectedStyle}
              >
                {s}
              </button>
            ))}

            <button
              onClick={() => setScenario("custom")}
              style={scenario === "custom" ? { background: "linear-gradient(to right, #34d399, #14b8a6)" } : {}}
              className={scenario === "custom" ? selectedStyle : unselectedStyle}
            >
              ✏️ Write my own scenario
            </button>
          </div>

          {scenario === "custom" && (
            <input
              className="mt-4 w-full rounded-xl bg-white/80 border border-zinc-200 text-zinc-800 placeholder:text-zinc-300 text-sm p-3 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
              placeholder="Describe the scenario, e.g. 'Returning an item at a store'"
              value={customScenario}
              onChange={(e) => setCustomScenario(e.target.value)}
            />
          )}

          {scenario && (
            <button
              onClick={startScenario}
              disabled={scenario === "custom" && !customScenario.trim()}
              className="mt-6 w-full rounded-2xl py-4 font-medium text-white shadow-md transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: "linear-gradient(to right, #34d399, #14b8a6)" }}
            >
              Start practice →
            </button>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-12 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50">
      <div className="w-full max-w-lg mx-auto flex flex-col h-full">

        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-zinc-400 uppercase tracking-wider font-medium mb-1">Scenario</p>
            <p className="text-zinc-700 text-sm font-medium">{activeScenario}</p>
          </div>
          <button onClick={restart} className="text-sm text-zinc-400 hover:text-zinc-600 transition">
            ✕ End
          </button>
        </div>

        <div className="flex flex-col gap-4 mb-6">
          {messages.map((msg, i) => {
            if (msg.role === "user") {
              return (
                <div key={i} className="flex justify-end">
                  <div
                    className="max-w-xs rounded-2xl rounded-br-sm px-4 py-3 text-sm text-white shadow-sm"
                    style={{ background: "linear-gradient(to right, #34d399, #14b8a6)" }}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            }
            const { reply, note } = splitReplyAndNote(msg.content);
            return (
              <div key={i} className="flex flex-col gap-2">
                <div className="flex justify-start">
                  <div className="max-w-xs rounded-2xl rounded-bl-sm px-4 py-3 text-sm bg-white border border-zinc-100 text-zinc-800 shadow-sm">
                    {reply}
                  </div>
                </div>
                {note && (
                  <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-2 text-xs text-amber-700 leading-relaxed">
                    {note}
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-sm px-4 py-3 text-sm bg-white border border-zinc-100 text-zinc-400 shadow-sm">
                Typing…
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-100 text-red-500 text-sm px-4 py-3">
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <div className="bg-white border border-zinc-100 rounded-2xl p-4 shadow-sm sticky bottom-6">
          <textarea
            className="w-full resize-none rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-800 placeholder:text-zinc-300 text-sm p-3 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
            rows={2}
            placeholder="Type what you would say…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="mt-3 w-full rounded-xl py-3 font-medium text-white text-sm shadow-sm transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: "linear-gradient(to right, #34d399, #14b8a6)" }}
          >
            Send
          </button>
        </div>

      </div>
    </main>
  );
}