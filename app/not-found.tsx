import Link from "next/link";
import { Activity, ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 subtle-grid opacity-50 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-8 max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Activity className="text-white w-6 h-6" />
          </div>
          <span className="text-lg font-black text-primary">DailyPulse</span>
        </div>

        {/* 404 Hero */}
        <div className="space-y-2">
          <div className="flex items-center justify-center">
            <Compass className="w-24 h-24 text-primary/20" strokeWidth={1} />
          </div>
          <h1 className="text-8xl font-headline font-black text-on-surface/10 leading-none select-none">
            404
          </h1>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-headline font-black text-on-surface">
            Page Not Found
          </h2>
          <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
            The page you're looking for has wandered off the grid. It may have been moved, deleted, or never existed.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="primary-gradient px-6 py-3 text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all justify-center"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <Link
            href="/help"
            className="px-6 py-3 bg-surface-container-lowest border border-outline-variant/20 text-on-surface font-bold rounded-xl hover:bg-surface-container-low transition-all justify-center flex items-center gap-2"
          >
            Help Center
          </Link>
        </div>
      </div>
    </div>
  );
}
