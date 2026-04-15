"use client";

import { useMockDataStore } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { useEffect, useState } from "react";
import { Timer, StopCircle, XCircle } from "lucide-react";

function formatElapsedTime(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

const CATEGORY_STYLES: Record<string, { badge: string; border: string }> = {
  Design:      { badge: "bg-blue-100 text-primary", border: "border-primary" },
  Development: { badge: "bg-purple-100 text-secondary", border: "border-secondary" },
  Meeting:     { badge: "bg-orange-100 text-tertiary", border: "border-tertiary" },
  Planning:    { badge: "bg-green-100 text-green-700", border: "border-green-500" },
  Review:      { badge: "bg-indigo-100 text-indigo-700", border: "border-indigo-500" },
  Other:       { badge: "bg-slate-100 text-slate-600", border: "border-slate-400" },
};

export default function ActiveTimer() {
  const { activeTimer, stopTimer, cancelTimer } = useMockDataStore();
  const { user } = useAuth();
  const [elapsed, setElapsed] = useState(0);

  const currentTimer = user ? activeTimer[user.id] : null;

  useEffect(() => {
    if (!currentTimer) {
      setElapsed(0);
      return;
    }

    const start = new Date(currentTimer.startTime).getTime();
    
    // Initial Tick
    setElapsed(Date.now() - start);

    const interval = setInterval(() => {
      setElapsed(Date.now() - start);
    }, 1000);

    return () => clearInterval(interval);
  }, [currentTimer]);

  if (!currentTimer) return null;

  const styles = CATEGORY_STYLES[currentTimer.category] || CATEGORY_STYLES.Other;

  return (
    <div className={`bg-surface-container-lowest rounded-2xl p-6 border-2 shadow-lg mb-8 animate-in fade-in slide-in-from-top-4 relative overflow-hidden ${styles.border}`}>
      {/* Pulse effect background */}
      <div className="absolute inset-0 bg-primary/5 animate-pulse rounded-2xl"></div>
      
      <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex-1 space-y-2 text-center sm:text-left z-10">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${styles.badge}`}>
              {currentTimer.category}
            </span>
          </div>
          <h3 className="font-headline text-xl font-extrabold text-on-surface truncate">
            {currentTimer.taskName}
          </h3>
          {currentTimer.description && (
            <p className="text-sm text-slate-500 font-medium line-clamp-1">{currentTimer.description}</p>
          )}
        </div>

        <div className="flex flex-col items-center sm:items-end gap-4 min-w-[200px] z-10">
          <div className="flex items-center gap-2 text-primary font-black font-headline text-5xl tabular-nums">
            <Timer className="w-8 h-8 opacity-80 mt-1" />
            {formatElapsedTime(elapsed)}
          </div>
          
          <div className="flex w-full gap-2">
            <button
              onClick={() => user && cancelTimer(user.id)}
              className="flex-1 py-2.5 px-4 rounded-xl text-slate-500 bg-surface-container-low font-bold text-xs uppercase tracking-wider hover:bg-slate-200 hover:text-error transition-all flex justify-center items-center gap-1.5"
            >
              <XCircle className="w-4 h-4" /> Cancel
            </button>
            <button
               onClick={() => user && stopTimer(user.id)}
              className="flex-1 py-2.5 px-4 rounded-xl text-white primary-gradient font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-md flex justify-center items-center gap-1.5"
            >
              <StopCircle className="w-4 h-4" /> Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
