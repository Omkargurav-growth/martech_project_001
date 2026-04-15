"use client";

import { useState } from "react";
import EodDraftView from "@/components/eod-report/EodDraftView";
import EodPreviewView from "@/components/eod-report/EodPreviewView";
import { cn } from "@/lib/utils";

export default function EodReportPage() {
  const [view, setView] = useState<"draft" | "preview">("draft");
  const [managerNote, setManagerNote] = useState("");

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 min-h-[calc(100vh-8rem)] flex flex-col">
      {/* Header (Only show in Draft view, Preview has its own formal header) */}
      {view === "draft" && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold text-on-surface tracking-tight font-headline">
                EOD Report: <span className="text-primary">{today}</span>
              </h1>
              <span className="px-2.5 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-widest border border-primary/20">
                Draft
              </span>
            </div>
            <p className="text-on-surface-variant text-sm font-medium">Review your daily progress and submit for manager approval.</p>
          </div>
          
          <div className="bg-surface-container-low p-1.5 rounded-2xl flex gap-1 border border-outline-variant/10 shadow-sm w-fit self-start md:self-auto">
            <button 
              onClick={() => setView("draft")}
              className={cn(
                "px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                "bg-surface-container-lowest text-primary shadow-sm"
              )}
            >
              Draft View
            </button>
            <button 
              onClick={() => setView("preview")}
              className={cn(
                "px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                "text-slate-500 hover:text-on-surface"
              )}
            >
              Preview Mode
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1">
        {view === "draft" ? (
          <EodDraftView 
            note={managerNote} 
            setNote={setManagerNote} 
            onPreview={(note) => {
              setManagerNote(note);
              setView("preview");
            }} 
          />
        ) : (
          <EodPreviewView 
            note={managerNote} 
            onBack={() => setView("draft")} 
          />
        )}
      </div>
    </div>
  );
}
