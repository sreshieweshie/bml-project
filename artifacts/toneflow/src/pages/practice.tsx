import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Send, Sparkles, User, UserCheck, Bot } from "lucide-react";
import { apiUrl } from "@/lib/api";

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
      const res = await fetch(apiUrl("/api/practice"), {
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
      const res = await fetch(apiUrl("/api/practice"), {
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

  if (!started) {
    return (
      <main className="min-h-[100dvh] px-6 py-12 bg-gradient-to-br from-[#e0f7fa] to-[#e6ffe6] relative overflow-hidden">
        <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#98fb98] rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse" />

        <div className="w-full max-w-lg mx-auto flex flex-col relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#20b2aa] hover:text-[#008b8b] transition-colors mb-10 w-fit font-bold bg-white/50 px-4 py-2 rounded-full border border-white/60 shadow-sm">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          <h1 className="text-5xl font-semibold text-[#20b2aa] tracking-tight mb-4">
            Practice a Conversation
          </h1>
          <p className="text-[#5f9ea0] text-lg font-medium max-w-sm mb-10">
            Choose a scenario to roleplay. The AI acts as the other person and gives you gentle feedback.
          </p>

          <div className="flex flex-col gap-4">
            {SCENARIOS.map((s) => (
              <button
                key={s}
                onClick={() => setScenario(s)}
                className={`w-full text-left rounded-[2rem] px-6 py-5 text-lg font-medium shadow-sm transition-all duration-300 border-2 ${
                  scenario === s 
                    ? "bg-[#20b2aa] text-white border-[#20b2aa] shadow-[0_8px_20px_-4px_rgba(32,178,170,0.5)] scale-[1.02]" 
                    : "bg-white/80 text-[#3cb371] border-white hover:border-[#b0e0e6] hover:shadow-md hover:-translate-y-0.5"
                }`}
              >
                {s}
              </button>
            ))}

            <button
              onClick={() => setScenario("custom")}
              className={`w-full text-left rounded-[2rem] px-6 py-5 text-lg font-medium shadow-sm transition-all duration-300 border-2 flex items-center gap-3 mt-2 ${
                scenario === "custom" 
                  ? "bg-[#20b2aa] text-white border-[#20b2aa] shadow-[0_8px_20px_-4px_rgba(32,178,170,0.5)] scale-[1.02]" 
                  : "bg-white/80 text-[#3cb371] border-white hover:border-[#b0e0e6] hover:shadow-md hover:-translate-y-0.5"
              }`}
            >
              <Sparkles className="w-6 h-6" /> Write my own scenario
            </button>
          </div>

          {scenario === "custom" && (
            <div className="mt-5 animate-in slide-in-from-top-4 fade-in duration-500">
              <input
                className="w-full rounded-[2rem] bg-white border-2 border-white text-[#20b2aa] placeholder:text-[#a8d8d8] text-lg font-medium p-6 shadow-sm focus:outline-none focus:ring-4 focus:ring-[#e0f7fa] focus:border-[#20b2aa] transition-all duration-300"
                placeholder="E.g. 'Returning an item at a store'"
                value={customScenario}
                onChange={(e) => setCustomScenario(e.target.value)}
              />
            </div>
          )}

          <div className="mt-12 h-20">
            {scenario && (
              <button
                onClick={startScenario}
                disabled={scenario === "custom" && !customScenario.trim()}
                className="w-full rounded-full py-5 font-bold text-white text-lg bg-[#20b2aa] shadow-[0_8px_30px_-4px_rgba(32,178,170,0.4)] transition-all duration-300 hover:bg-[#008b8b] hover:-translate-y-1 disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed flex items-center justify-center gap-3 animate-in slide-in-from-bottom-8 fade-in"
              >
                Start Practice <ArrowLeft className="w-5 h-5 rotate-180" />
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[100dvh] px-4 md:px-6 py-6 md:py-12 bg-gradient-to-br from-[#e0f7fa] to-[#e6ffe6] relative flex flex-col">
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] pointer-events-none" />
      
      <div className="w-full max-w-2xl mx-auto flex flex-col h-full flex-1 relative z-10">

        <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-white/50">
          <div>
            <p className="text-sm text-[#48d1cc] uppercase tracking-widest font-bold mb-1.5">Scenario</p>
            <p className="text-[#008080] text-xl font-semibold font-display">{activeScenario}</p>
          </div>
          <button onClick={restart} className="text-base font-bold text-[#5f9ea0] hover:text-[#008b8b] transition-colors px-5 py-2.5 rounded-full hover:bg-white/50 border border-transparent hover:border-white shadow-sm">
            End session
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col gap-8 mb-6 pb-4 pr-2">
          {messages.map((msg, i) => {
            if (msg.role === "user") {
              return (
                <div key={i} className="flex justify-end animate-in slide-in-from-right-8 fade-in duration-500">
                  <div className="max-w-[80%] flex flex-col items-end gap-1">
                    <div className="bg-[#20b2aa] text-white rounded-[2rem] rounded-br-md px-6 py-4 text-lg font-medium shadow-[0_4px_15px_-3px_rgba(32,178,170,0.3)] border border-[#48d1cc]">
                      {msg.content}
                    </div>
                  </div>
                </div>
              );
            }
            const { reply, note } = splitReplyAndNote(msg.content);
            return (
              <div key={i} className="flex flex-col gap-4 animate-in slide-in-from-left-8 fade-in duration-500">
                <div className="flex justify-start">
                  <div className="max-w-[85%] flex items-end gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#e0f7fa] border-2 border-white flex items-center justify-center shrink-0 mb-1 shadow-sm">
                      <Bot className="w-5 h-5 text-[#20b2aa]" />
                    </div>
                    <div className="bg-white text-[#008b8b] border-2 border-white rounded-[2rem] rounded-bl-md px-6 py-4 text-lg font-medium shadow-sm">
                      {reply}
                    </div>
                  </div>
                </div>
                {note && (
                  <div className="flex justify-start pl-12 animate-in fade-in zoom-in duration-700 delay-300 fill-mode-both">
                    <div className="bg-[#f0ffff] border-2 border-[#afeeee] rounded-[1.5rem] px-5 py-4 text-base font-medium text-[#5f9ea0] leading-relaxed max-w-[85%] flex items-start gap-3 shadow-[0_4px_15px_-3px_rgba(175,238,238,0.3)]">
                      <Sparkles className="w-5 h-5 mt-0.5 shrink-0 text-[#40e0d0]" />
                      <span>{note}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start pl-12">
              <div className="bg-white/80 border-2 border-white rounded-[2rem] rounded-bl-md px-6 py-4 text-sm text-[#20b2aa] flex gap-1.5 items-center shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-[#48d1cc] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#48d1cc] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#48d1cc] animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-[1.5rem] bg-[#ffe4e1] border-2 border-[#ffb6c1] text-[#cd5c5c] text-base font-medium px-5 py-4 text-center mx-10 shadow-sm">
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <div className="bg-white border-2 border-white rounded-full p-2.5 shadow-[0_8px_30px_-4px_rgba(32,178,170,0.2)] sticky bottom-6 mx-auto w-full flex gap-3 items-end transition-all focus-within:ring-4 focus-within:ring-[#e0f7fa] focus-within:border-[#20b2aa]">
          <textarea
            className="flex-1 resize-none bg-transparent border-none text-[#008b8b] placeholder:text-[#a8d8d8] text-lg font-medium px-5 py-3 focus:outline-none min-h-[56px] max-h-32 rounded-3xl"
            rows={1}
            placeholder="Type your reply…"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              e.target.style.height = 'auto';
              e.target.style.height = `${Math.min(e.target.scrollHeight, 128)}px`;
            }}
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
            className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 bg-[#20b2aa] text-white shadow-md transition-all hover:bg-[#008b8b] hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>

      </div>
    </main>
  );
}
