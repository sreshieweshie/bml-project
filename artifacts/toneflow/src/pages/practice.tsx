import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Send, Sparkles, User, UserCheck, Bot } from "lucide-react";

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

  if (!started) {
    return (
      <main className="min-h-[100dvh] px-6 py-12 bg-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}></div>
        <div className="w-full max-w-lg mx-auto flex flex-col relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 w-fit font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          <h1 className="text-4xl font-medium text-foreground tracking-tight mb-3">
            Practice a Conversation
          </h1>
          <p className="text-muted-foreground text-base max-w-sm mb-10">
            Choose a scenario to roleplay. The AI acts as the other person and gives you gentle feedback.
          </p>

          <div className="flex flex-col gap-3">
            {SCENARIOS.map((s) => (
              <button
                key={s}
                onClick={() => setScenario(s)}
                className={`w-full text-left rounded-2xl px-5 py-4 text-base font-medium shadow-sm transition-all duration-300 border ${
                  scenario === s 
                    ? "bg-chart-2 text-primary-foreground border-chart-2 shadow-md scale-[1.01]" 
                    : "bg-card text-foreground border-border hover:border-chart-2/30 hover:bg-accent/20"
                }`}
              >
                {s}
              </button>
            ))}

            <button
              onClick={() => setScenario("custom")}
              className={`w-full text-left rounded-2xl px-5 py-4 text-base font-medium shadow-sm transition-all duration-300 border flex items-center gap-3 ${
                scenario === "custom" 
                  ? "bg-chart-2 text-primary-foreground border-chart-2 shadow-md scale-[1.01]" 
                  : "bg-card text-foreground border-border hover:border-chart-2/30 hover:bg-accent/20"
              }`}
            >
              <Sparkles className="w-5 h-5" /> Write my own scenario
            </button>
          </div>

          {scenario === "custom" && (
            <div className="mt-4 animate-in slide-in-from-top-2 fade-in duration-300">
              <input
                className="w-full rounded-2xl bg-card border border-border text-foreground placeholder:text-muted-foreground text-base p-5 focus:outline-none focus:ring-2 focus:ring-chart-2/40 focus:border-chart-2/40 transition-all duration-300"
                placeholder="E.g. 'Returning an item at a store'"
                value={customScenario}
                onChange={(e) => setCustomScenario(e.target.value)}
              />
            </div>
          )}

          <div className="mt-10 h-16">
            {scenario && (
              <button
                onClick={startScenario}
                disabled={scenario === "custom" && !customScenario.trim()}
                className="w-full rounded-2xl py-4 font-medium text-primary-foreground bg-chart-2 shadow-sm transition-all duration-300 hover:bg-chart-2/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 animate-in slide-in-from-bottom-4 fade-in"
              >
                Start Practice <ArrowLeft className="w-4 h-4 rotate-180" />
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[100dvh] px-4 md:px-6 py-6 md:py-12 bg-background relative flex flex-col">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}></div>
      <div className="w-full max-w-2xl mx-auto flex flex-col h-full flex-1 relative z-10">

        <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Scenario</p>
            <p className="text-foreground text-base font-medium">{activeScenario}</p>
          </div>
          <button onClick={restart} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-lg hover:bg-muted/50">
            End session
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col gap-6 mb-6 pb-4">
          {messages.map((msg, i) => {
            if (msg.role === "user") {
              return (
                <div key={i} className="flex justify-end animate-in slide-in-from-right-4 fade-in duration-300">
                  <div className="max-w-[85%] flex flex-col items-end gap-1">
                    <div className="bg-chart-2 text-primary-foreground rounded-2xl rounded-br-sm px-5 py-3.5 text-base shadow-sm">
                      {msg.content}
                    </div>
                  </div>
                </div>
              );
            }
            const { reply, note } = splitReplyAndNote(msg.content);
            return (
              <div key={i} className="flex flex-col gap-3 animate-in slide-in-from-left-4 fade-in duration-300">
                <div className="flex justify-start">
                  <div className="max-w-[85%] flex items-end gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0 mb-1">
                      <Bot className="w-4 h-4 text-accent-foreground" />
                    </div>
                    <div className="bg-card border border-border text-foreground rounded-2xl rounded-bl-sm px-5 py-3.5 text-base shadow-sm">
                      {reply}
                    </div>
                  </div>
                </div>
                {note && (
                  <div className="flex justify-start pl-10">
                    <div className="bg-accent/30 border border-accent rounded-xl px-4 py-3 text-sm text-accent-foreground leading-relaxed max-w-[80%] flex items-start gap-2">
                      <Sparkles className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{note}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start pl-10 animate-pulse">
              <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-5 py-3 text-sm text-muted-foreground flex gap-1 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50"></span>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm px-4 py-3 text-center mx-10">
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <div className="bg-card border border-border rounded-3xl p-3 shadow-sm sticky bottom-6 mx-auto w-full flex gap-3 items-end transition-all focus-within:ring-2 focus-within:ring-chart-2/40 focus-within:border-chart-2/40">
          <textarea
            className="flex-1 resize-none bg-transparent border-none text-foreground placeholder:text-muted-foreground text-base p-3 focus:outline-none min-h-[52px] max-h-32"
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
            className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-chart-2 text-primary-foreground shadow-sm transition-all hover:bg-chart-2/90 disabled:opacity-50 disabled:cursor-not-allowed mb-0.5"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

      </div>
    </main>
  );
}
