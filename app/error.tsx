"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Activity, ArrowLeft, RefreshCw, AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[DailyPulse Error]", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 subtle-grid opacity-50 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-error/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-8 max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Activity className="text-white w-6 h-6" />
          </div>
          <span className="text-lg font-black text-primary">DailyPulse</span>
        </div>

        {/* Error Icon */}
        <div className="flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-error/5 border border-error/10 flex items-center justify-center">
            <AlertTriangle className="w-12 h-12 text-error/60" strokeWidth={1.5} />
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-headline font-black text-on-surface">
            Something Went Wrong
          </h2>
          <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
            An unexpected error disrupted the pulse. Our systems have been notified. You can try again or return to the dashboard.
          </p>
          {error.digest && (
            <p className="text-[10px] font-mono text-slate-400 bg-surface-container-low px-3 py-1.5 rounded-lg inline-block">
              Error ID: {error.digest}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="primary-gradient px-6 py-3 text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all justify-center"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-3 bg-surface-container-lowest border border-outline-variant/20 text-on-surface font-bold rounded-xl hover:bg-surface-container-low transition-all justify-center flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
