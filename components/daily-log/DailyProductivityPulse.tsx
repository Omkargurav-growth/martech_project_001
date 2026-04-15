"use client";

import { useMockDataStore } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { Zap, AlertCircle, Clock, Calendar } from "lucide-react";

export default function DailyProductivityPulse() {
  const { logs } = useMockDataStore();
  const { user } = useAuth();
  
  const today = new Date().toISOString().split('T')[0];
  const userLogs = user ? logs.filter(l => l.userId === user.id && l.date === today) : [];

  const totalLogged = userLogs.reduce((sum, e) => sum + e.durationMinutes, 0);
  const workdayMinutes = 8 * 60;
  const unlogged = Math.max(0, workdayMinutes - totalLogged);
  
  const hLogged = Math.floor(totalLogged / 60);
  const mLogged = totalLogged % 60;
  
  const hUnlogged = Math.floor(unlogged / 60);
  const mUnlogged = unlogged % 60;
  
  const progressPercent = Math.min(100, Math.round((totalLogged / workdayMinutes) * 100));

  // Category breakdown
  const timerMinutes = userLogs.filter(e => e.isTimer).reduce((sum, e) => sum + e.durationMinutes, 0);
  const manualMinutes = userLogs.filter(e => !e.isTimer).reduce((sum, e) => sum + e.durationMinutes, 0);

  return (
    <section className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
      <div className="flex items-center gap-2 mb-6">
        <Zap className="w-5 h-5 text-primary fill-primary" />
        <h3 className="font-headline text-lg font-extrabold text-on-surface">Daily Productivity Pulse</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Total Logged */}
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/5 shadow-sm">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Total Logged</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-headline font-black text-on-surface">{hLogged}.{Math.round(mLogged/6)}</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Hours</span>
          </div>
        </div>

        {/* Unlogged Gap */}
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/5 shadow-sm">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1 text-error/70">Unlogged Gap</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-headline font-black text-error">{hUnlogged}.{Math.round(mUnlogged/6)}</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Hours</span>
          </div>
        </div>

        {/* Timer Tracking */}
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/5 shadow-sm">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Task Timer</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-headline font-black text-secondary">{Math.floor(timerMinutes/60)}.{Math.round((timerMinutes%60)/6)}</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Hours</span>
          </div>
        </div>

        {/* Manual Entries */}
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/5 shadow-sm">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Manual Entry</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-headline font-black text-primary">{Math.floor(manualMinutes/60)}.{Math.round((manualMinutes%60)/6)}</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Hours</span>
          </div>
        </div>
      </div>

      {/* Goal Progress */}
      <div className="mt-8 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs font-black text-on-surface uppercase tracking-tight">Daily Goal Progress</span>
          <span className="text-xs font-black text-primary">{progressPercent}%</span>
        </div>
        <div className="w-full h-3 bg-surface-container-low border border-outline-variant/10 rounded-full overflow-hidden p-0.5">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        
        {unlogged > 0 ? (
          <div className="flex items-start gap-2 pt-2">
            <AlertCircle className="w-3 h-3 text-error flex-shrink-0 mt-0.5" />
            <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed">
              You have <span className="font-bold text-error">{hUnlogged}h {mUnlogged}m</span> of unlogged time. Complete your entries to reach your 8-hour target.
            </p>
          </div>
        ) : (
          <p className="text-[10px] text-green-600 font-bold leading-relaxed pt-2 flex items-center gap-1">
            <Calendar className="w-3 h-3" /> Daily target achieved! Excellent rhythm today.
          </p>
        )}
      </div>
    </section>
  );
}
