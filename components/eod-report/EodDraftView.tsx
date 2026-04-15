"use client";

import { useMockDataStore } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { Filter, Play, CheckCircle2, ListPlus, AlignLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface EodDraftViewProps {
  onPreview: (note: string) => void;
  note: string;
  setNote: (note: string) => void;
}

export default function EodDraftView({ onPreview, note, setNote }: EodDraftViewProps) {
  const { logs } = useMockDataStore();
  const { user } = useAuth();
  
  const today = new Date().toISOString().split('T')[0];
  const entries = user ? logs.filter(l => l.userId === user.id && l.date === today) : [];

  // Calculations
  const totalLogged = entries.reduce((sum, e) => sum + e.durationMinutes, 0);
  const workdayMinutes = 8 * 60;
  const unlogged = Math.max(0, workdayMinutes - totalLogged);
  const manualCount = entries.filter((e) => !e.isTimer).length;
  
  // Group entries by task
  const taskGroups = entries.reduce((acc, entry) => {
    if (!acc[entry.taskName]) {
      acc[entry.taskName] = { 
        name: entry.taskName, 
        category: entry.category, 
        durationMinutes: 0, 
        status: entry.isTimer ? "In Progress" : "Completed" 
      };
    }
    acc[entry.taskName].durationMinutes += entry.durationMinutes;
    return acc;
  }, {} as Record<string, { name: string; category: string; durationMinutes: number; status: string }>);

  const tasks = Object.values(taskGroups);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm border-b-4 border-b-primary">
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-1">Total Hours</p>
          <h3 className="text-3xl font-black text-on-surface font-headline">{(totalLogged / 60).toFixed(1)}</h3>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-1">Tasks</p>
          <h3 className="text-3xl font-black text-on-surface font-headline">{tasks.length}</h3>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-1">Manual Logs</p>
          <h3 className="text-3xl font-black text-on-surface font-headline">{manualCount}</h3>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-1">Unlogged</p>
          <h3 className="text-3xl font-black text-error font-headline">{(unlogged / 60).toFixed(1)}h</h3>
        </div>
      </div>

      {/* Task Table Container */}
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden">
        <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant/10 flex justify-between items-center">
          <h4 className="font-bold text-on-surface font-headline">Daily Task Breakdown</h4>
          <Filter className="w-4 h-4 text-slate-500 cursor-pointer hover:text-primary transition-colors" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-outline-variant/10 bg-surface-container-lowest">
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest whitespace-nowrap">Task Name</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest whitespace-nowrap">Spent Today</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest whitespace-nowrap">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest whitespace-nowrap">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest text-right whitespace-nowrap">Include</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-sm text-slate-500 font-medium">No tasks logged today.</td>
                </tr>
              ) : tasks.map((t, idx) => (
                <tr key={idx} className="group hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-on-surface text-sm">{t.name}</div>
                  </td>
                  <td className="px-6 py-4 font-black tabular-nums text-sm">{(t.durationMinutes / 60).toFixed(1)}h</td>
                  <td className="px-6 py-4 text-on-surface-variant text-sm font-medium">{t.category}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      t.status === "In Progress" ? "bg-primary/10 text-primary" : "bg-surface-container-high text-on-surface-variant"
                    )}>
                      {t.status === "In Progress" && <Play className="w-3 h-3 fill-primary" />}
                      {t.status === "Completed" && <CheckCircle2 className="w-3 h-3" />}
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <input 
                      defaultChecked 
                      type="checkbox" 
                      className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20 cursor-pointer" 
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Daily Logs Section (Visual summary only for draft) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-xl text-on-surface font-headline">Ad-hoc Activity Logs</h4>
          <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant/30 rounded-xl text-xs font-bold text-primary hover:bg-primary/5 transition-all">
            <ListPlus className="w-4 h-4" /> Add Note
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {entries.filter(e => !e.isTimer).slice(0, 2).map((e, idx) => (
            <div key={idx} className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                    <AlignLeft className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{e.category}</p>
                    <p className="text-sm font-bold text-on-surface">{e.startTime} - {e.endTime}</p>
                  </div>
                </div>
                <input defaultChecked type="checkbox" className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20 cursor-pointer" />
              </div>
              <p className="text-sm text-on-surface bg-surface-container-low p-3 rounded-xl border border-transparent focus-within:border-primary/30 focus-within:bg-white truncate">
                {e.description || e.taskName}
              </p>
            </div>
          ))}
          {entries.filter(e => !e.isTimer).length === 0 && (
             <div className="col-span-1 md:col-span-2 text-center py-6 text-sm text-slate-500 font-medium">No manual entries logged.</div>
          )}
        </div>
      </div>

      {/* Manager Note */}
      <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/10 shadow-sm space-y-4">
        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Note to Manager (Optional)</label>
        <textarea 
          className="w-full border-2 border-transparent rounded-xl bg-surface-container-low focus:border-primary/50 focus:bg-white outline-none transition-all text-sm font-medium text-on-surface p-4 placeholder:text-slate-400 resize-none shadow-inner shadow-black/5" 
          placeholder="Summarize your key achievements or flag any blockers..." 
          rows={4}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <div className="flex justify-end pt-4">
          <button 
            onClick={() => onPreview(note)}
            className="primary-gradient px-8 py-3.5 text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all group"
          >
            Preview Report <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
