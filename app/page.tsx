import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50">
      <div className="w-full max-w-md flex flex-col items-center text-center">

        {/* Title */}
        <h1 className="text-5xl font-semibold text-zinc-900 tracking-tight">
          Toneflow
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-zinc-600 text-base max-w-sm">
          Understand messages. Practice conversations. Feel more confident in social situations.
        </p>

        {/* Buttons */}
        <div className="mt-12 w-full flex flex-col gap-4">

          <Link href="/tone">
            <button className="w-full rounded-2xl py-4 font-medium text-white shadow-md transition
              bg-gradient-to-r from-sky-500 to-blue-500 hover:opacity-90">
              Check a Message
            </button>
          </Link>

          <Link href="/practice">
            <button className="w-full rounded-2xl py-4 font-medium text-white shadow-md transition
              bg-gradient-to-r from-emerald-400 to-teal-500 hover:opacity-90">
              Practice a Conversation
            </button>
          </Link>

          <Link href="/chat">
            <button className="w-full rounded-2xl py-4 font-medium text-zinc-700 bg-white/70 backdrop-blur border border-white shadow-sm hover:bg-white transition">
              Other Help
            </button>
          </Link>

        </div>

      </div>
    </main>
  );
}