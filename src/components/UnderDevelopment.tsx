import { Wrench, ShieldCheck } from "lucide-react";

export default function UnderDevelopment() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#060f1e] flex items-center justify-center p-4 select-none">
      {/* Ambient blurred background shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-600/25 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-1/3 w-80 h-80 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none" />

      {/* Full-screen subtle blur layer */}
      <div className="absolute inset-0 backdrop-blur-2xl bg-slate-950/40 pointer-events-none" />

      {/* Center Card */}
      <div className="relative z-10 max-w-lg w-full bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-8 sm:p-10 text-center shadow-2xl">
        <div className="mx-auto mb-6 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
          <Wrench className="w-8 h-8 text-white" />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          VRAT System Integrators
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
          Under Development
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Our website is currently undergoing scheduled development and updates.
          We will be back online shortly. Thank you for your patience.
        </p>
      </div>
    </div>
  );
}

