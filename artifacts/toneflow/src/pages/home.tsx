import { Link } from "wouter";
import { MessageSquareText, Users, LifeBuoy } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center p-6 bg-gradient-to-br from-[#ffe5ec] to-[#ffebd6] selection:bg-primary/40 relative overflow-hidden">
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#ffb6c1] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#ffddab] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="w-full max-w-md flex flex-col items-center relative z-10">
        <div className="mb-8 w-24 h-24 bg-white rounded-full flex items-center justify-center rotate-3 shadow-[0_8px_30px_-4px_rgba(255,182,193,0.6)] transition-transform hover:rotate-12 hover:scale-105 duration-500 border-4 border-[#ffe5ec]">
          <MessageSquareText className="w-12 h-12 text-[#ff8da1]" strokeWidth={2} />
        </div>

        <h1 className="text-5xl font-semibold text-[#ff6b8b] tracking-tight mb-4 text-center">
          Toneflow
        </h1>
        
        <p className="text-[#a07483] text-lg text-center max-w-sm mb-12 leading-relaxed font-medium">
          A gentle space to understand messages and practice social conversations.
        </p>

        <div className="w-full flex flex-col gap-5">
          <Link href="/tone" className="group relative w-full flex items-center gap-5 p-6 bg-white/80 backdrop-blur-sm rounded-[2rem] border-2 border-white shadow-[0_8px_30px_-4px_rgba(216,191,216,0.3)] hover:shadow-[0_12px_40px_-4px_rgba(216,191,216,0.5)] hover:-translate-y-1 hover:border-[#e6e6fa] transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-[#e6e6fa] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <MessageSquareText className="w-7 h-7 text-[#9370db]" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-medium text-[#7a5bba] font-display">Check a Message</h2>
              <p className="text-sm text-[#a394c6] font-medium">Find out what they might mean</p>
            </div>
          </Link>

          <Link href="/practice" className="group relative w-full flex items-center gap-5 p-6 bg-white/80 backdrop-blur-sm rounded-[2rem] border-2 border-white shadow-[0_8px_30px_-4px_rgba(152,251,152,0.3)] hover:shadow-[0_12px_40px_-4px_rgba(152,251,152,0.5)] hover:-translate-y-1 hover:border-[#e0f7fa] transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-[#e0f7fa] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Users className="w-7 h-7 text-[#20b2aa]" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-medium text-[#20b2aa] font-display">Practice a Conversation</h2>
              <p className="text-sm text-[#7bb8b4] font-medium">Roleplay scenarios with AI</p>
            </div>
          </Link>

          <Link href="/chat" className="group relative w-full flex items-center gap-5 p-6 bg-white/60 backdrop-blur-sm rounded-[2rem] border-2 border-transparent hover:border-[#fffacd] hover:bg-white/80 hover:-translate-y-1 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(255,250,205,0.3)]">
            <div className="w-14 h-14 rounded-full bg-[#fffacd] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <LifeBuoy className="w-7 h-7 text-[#daa520]" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-medium text-[#daa520] font-display">Help & FAQ</h2>
              <p className="text-sm text-[#cdad5d] font-medium">Learn how this works</p>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
