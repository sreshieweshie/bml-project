import { Link } from "wouter";
import { MessageSquareText, Users, LifeBuoy } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center p-6 bg-background selection:bg-primary/20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}></div>
      
      <div className="w-full max-w-md flex flex-col items-center relative z-10">
        <div className="mb-8 w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center rotate-3 transition-transform hover:rotate-6 duration-500">
          <MessageSquareText className="w-10 h-10 text-primary" strokeWidth={1.5} />
        </div>

        <h1 className="text-5xl font-medium text-foreground tracking-tight mb-4 text-center">
          Toneflow
        </h1>
        
        <p className="text-muted-foreground text-lg text-center max-w-sm mb-12 leading-relaxed">
          A quiet space to understand messages and practice social conversations.
        </p>

        <div className="w-full flex flex-col gap-4">
          <Link href="/tone" className="group relative w-full flex items-center gap-4 p-5 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <MessageSquareText className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-medium text-foreground">Check a Message</h2>
              <p className="text-sm text-muted-foreground">Find out what they might mean</p>
            </div>
          </Link>

          <Link href="/practice" className="group relative w-full flex items-center gap-4 p-5 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-chart-2/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-chart-2/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <Users className="w-6 h-6 text-chart-2" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-medium text-foreground">Practice a Conversation</h2>
              <p className="text-sm text-muted-foreground">Roleplay scenarios with AI</p>
            </div>
          </Link>

          <Link href="/chat" className="group relative w-full flex items-center gap-4 p-5 bg-transparent rounded-2xl border border-transparent hover:bg-muted/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <LifeBuoy className="w-6 h-6 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-medium text-foreground">Help & FAQ</h2>
              <p className="text-sm text-muted-foreground">Learn how this works</p>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
