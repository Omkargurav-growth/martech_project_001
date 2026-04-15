"use client";

import { useMockDataStore } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { ArrowLeft, Download, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface EodPreviewViewProps {
  onBack: () => void;
  note: string;
}

export default function EodPreviewView({ onBack, note }: EodPreviewViewProps) {
  const { logs, submitReport } = useMockDataStore();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];
  const entries = user ? logs.filter(l => l.userId === user.id && l.date === todayStr) : [];

  // Group entries by task
  const taskGroups = entries.reduce((acc, entry) => {
    if (!acc[entry.taskName]) {
      acc[entry.taskName] = { 
        name: entry.taskName, 
        durationMinutes: 0,
        description: entry.description || "No description provided."
      };
    }
    acc[entry.taskName].durationMinutes += entry.durationMinutes;
    return acc;
  }, {} as Record<string, { name: string; durationMinutes: number; description: string }>);

  const tasks = Object.values(taskGroups);
  const totalLogged = entries.reduce((sum, e) => sum + e.durationMinutes, 0);
  const manualEntries = entries.filter(e => !e.isTimer);

  const handleSubmit = () => {
    if (!user) return;
    setIsSubmitting(true);
    
    submitReport({
      userId: user.id,
      date: todayStr,
      totalHours: totalLogged / 60,
      tasksCompleted: tasks.length,
      notes: note,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1000);
  };

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="max-w-4xl mx-auto py-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-white p-12 shadow-2xl rounded-2xl border border-outline-variant/10 ring-1 ring-black/5 relative overflow-hidden">
        
        {/* Success Overlay state */}
        {isSuccess && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center animate-in fade-in duration-300">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-3xl font-headline font-black text-on-surface mb-2">Report Submitted!</h3>
            <p className="text-slate-500 font-medium mb-8">Your End of Day report has been sent to your manager for approval.</p>
            <button 
              onClick={onBack}
              className="px-6 py-3 bg-surface-container-low text-on-surface font-bold rounded-xl hover:bg-surface-variant transition-colors"
            >
              Return to Dashboard
            </button>
          </div>
        )}

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

        {/* Formal Header */}
        <div className="flex justify-between items-start border-b-2 border-outline-variant/10 pb-8 mb-10 relative">
          <div>
            <h2 className="text-xl font-black text-primary tracking-tighter mb-4 opacity-80">DailyPulse</h2>
            <h3 className="text-3xl font-black text-on-surface font-headline">End of Day Report</h3>
            <p className="text-sm font-bold text-slate-500 mt-2 uppercase tracking-wide">{today}</p>
          </div>
          <div className="text-right">
            <p className="font-extrabold text-on-surface">{user?.name || "Loading..."}</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">{user?.role || "Staff"}</p>
            <p className="text-xs font-medium text-slate-400 mt-0.5">{user?.email}</p>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="mb-10">
          <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Executive Summary</h4>
          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
            <p className="text-on-surface font-medium leading-relaxed">
              Completed <span className="font-bold">{(totalLogged / 60).toFixed(1)} hours</span> of logged activity focused across <span className="font-bold text-primary">{tasks.length}</span> main tasks.
            </p>
          </div>
        </div>

        {/* Task Breakdown */}
        <div className="mb-10">
          <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Project Milestones & Focus</h4>
          <div className="space-y-2">
            {tasks.map((task, idx) => (
              <div key={idx} className="flex justify-between items-start py-4 px-2 border-b border-outline-variant/10 last:border-0 hover:bg-surface-container-lowest transition-colors">
                <div className="pr-8">
                  <p className="font-bold text-on-surface text-sm mb-1">{task.name}</p>
                  <p className="text-xs font-medium text-slate-500 leading-relaxed">{task.description}</p>
                </div>
                <span className="font-mono font-bold text-slate-700 bg-surface-container-low px-2.5 py-1 rounded-md text-xs whitespace-nowrap">
                  {(task.durationMinutes / 60).toFixed(1)}h
                </span>
              </div>
            ))}
            {tasks.length === 0 && (
              <p className="text-sm text-slate-500 italic">No task milestones recorded to display.</p>
            )}
          </div>
        </div>

        {/* Manual Logs Summary (if any) */}
        {manualEntries.length > 0 && (
          <div className="mb-10">
            <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Ad-hoc & Admin Activity</h4>
            <div className="grid grid-cols-1 gap-2">
              {manualEntries.map((e, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-surface-container-lowest border border-outline-variant/5 p-4 rounded-xl shadow-sm">
                  <span className="text-[10px] font-black text-slate-400 w-24 tabular-nums border-r border-outline-variant/20">{e.startTime} - {e.endTime}</span>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-primary uppercase">{e.category}</p>
                    <p className="text-sm font-medium text-on-surface mt-0.5">{e.description || e.taskName}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Manager Notes */}
        {note && (
          <div className="mb-4">
            <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Additional Notes</h4>
            <div className="border-l-4 border-primary/30 pl-4 py-1">
              <p className="text-slate-600 text-sm italic leading-relaxed font-medium">"{note}"</p>
            </div>
          </div>
        )}

        {/* Footer Action */}
        <div className="mt-16 flex items-center justify-between pt-8 border-t border-outline-variant/10">
          <button 
            onClick={onBack}
            className="text-slate-400 font-bold hover:text-primary flex items-center gap-2 text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Edit
          </button>
          
          <div className="flex gap-4">
            <button className="px-6 py-3 border-2 border-outline-variant/30 rounded-xl text-sm font-bold text-slate-600 hover:bg-surface-container-low transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" /> Save PDF
            </button>
            <button 
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-8 py-3 primary-gradient text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isSubmitting ? (
                <span className="animate-pulse">Submitting...</span>
              ) : (
                <>
                  Submit Report <Send className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
