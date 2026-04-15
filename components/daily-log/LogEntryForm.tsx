"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMockDataStore, LogCategory } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { PlusCircle, Clock, Link2, AlignLeft, CheckCircle2, Play } from "lucide-react";
import { useState } from "react";

const CATEGORIES: LogCategory[] = ["Design", "Development", "Meeting", "Planning", "Review", "Other"];

const logEntrySchema = z.object({
  mode: z.enum(["manual", "timer"]),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  category: z.enum(["Design", "Development", "Meeting", "Planning", "Review", "Other"]),
  taskName: z.string().min(2, "Task name is required"),
  description: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.mode === "manual") {
    if (!data.startTime) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Start time is required", path: ["startTime"] });
    }
    if (!data.endTime) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "End time is required", path: ["endTime"] });
    }
    if (data.startTime && data.endTime) {
      const [sh, sm] = data.startTime?.split(":").map(Number) || [0, 0];
      const [eh, em] = data.endTime?.split(":").map(Number) || [0, 0];
      if (eh * 60 + em <= sh * 60 + sm) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "End time must be after start time", path: ["endTime"] });
      }
    }
  }
});

type LogEntryForm = z.infer<typeof logEntrySchema>;

export default function LogEntryForm() {
  const { addLog, startTimer, activeTimer, tasks } = useMockDataStore();
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [showTasks, setShowTasks] = useState(false);

  const isAdmin = user?.role === "Super Admin";
  const logLabel = isAdmin ? "Admin Log" : "Daily Log";

  // Filter tasks assigned to current user
  const assignedTasks = tasks.filter(t => t.assignedTo === user?.id);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LogEntryForm>({
    resolver: zodResolver(logEntrySchema),
    defaultValues: {
      mode: "manual",
      startTime: "14:00",
      endTime: "15:30",
      category: isAdmin ? "Other" : "Development",
      taskName: "",
      description: "",
    },
  });

  const mode = watch("mode");
  const startTime = watch("startTime");
  const endTime = watch("endTime");
  const taskName = watch("taskName");

  const filteredSelection = assignedTasks.filter(t => 
    t.title.toLowerCase().includes(taskName.toLowerCase())
  );

  function calcDurationLabel(): string {
    if (mode !== "manual" || !startTime || !endTime) return "";
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    const diff = eh * 60 + em - (sh * 60 + sm);
    if (diff <= 0) return "";
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    return h > 0 ? `${h}h ${m > 0 ? `${m}m` : ""}`.trim() : `${m}m`;
  }

  const handleTaskSelect = (task: typeof tasks[0]) => {
    setValue("taskName", task.title);
    setValue("category", task.category);
    setValue("description", task.description);
    setShowTasks(false);
  };

  const onSubmit = async (data: LogEntryForm) => {
    if (!user) return;

    if (data.mode === "timer") {
      startTimer(user.id, data.taskName, data.category, data.description || "");
      reset({ mode: "manual", category: data.category, taskName: "", description: "" });
      return;
    }

    addLog({
      userId: user.id,
      date: new Date().toISOString().split('T')[0],
      startTime: data.startTime!,
      endTime: data.endTime!,
      category: data.category,
      taskName: data.taskName,
      description: data.description || "",
      isTimer: false,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset({ mode: "manual", startTime: data.endTime, endTime: "", category: data.category, taskName: "", description: "" });
    }, 1500);
  };

  const durationLabel = calcDurationLabel();

  return (
    <section className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/10 shadow-sm relative">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {mode === "timer" ? <Play className="w-5 h-5 text-secondary" /> : <PlusCircle className="w-5 h-5 text-primary" />}
          <h3 className="font-headline text-lg font-extrabold text-on-surface">
            {mode === "timer" ? (isAdmin ? "Start Admin Timer" : "Start Timer") : `New ${logLabel} Entry`}
          </h3>
        </div>
        
        {/* Toggle Mode */}
        <div className="flex bg-surface-container-low p-1 rounded-xl border border-outline-variant/10 w-fit">
          <button 
            type="button"
            onClick={() => setValue("mode", "manual")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${mode === "manual" ? "bg-surface-container-lowest shadow-sm text-primary" : "text-slate-500 hover:text-on-surface"}`}
          >
            Manual
          </button>
          <button 
            type="button"
            onClick={() => setValue("mode", "timer")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${mode === "timer" ? "bg-surface-container-lowest shadow-sm text-secondary" : "text-slate-500 hover:text-on-surface"}`}
          >
            Timer
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Conditional Time Range */}
        {mode === "manual" && (
          <div className="grid grid-cols-2 gap-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <Clock className="w-3 h-3" /> Start Time
              </label>
              <input
                {...register("startTime")}
                type="time"
                className="w-full bg-surface-container-low border-2 border-transparent rounded-xl text-sm py-3 px-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
              />
              {errors.startTime && <p className="text-[10px] text-error font-semibold">{errors.startTime.message}</p>}
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <Clock className="w-3 h-3" /> End Time
              </label>
              <input
                {...register("endTime")}
                type="time"
                className="w-full bg-surface-container-low border-2 border-transparent rounded-xl text-sm py-3 px-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
              />
              {errors.endTime && <p className="text-[10px] text-error font-semibold">{errors.endTime.message}</p>}
            </div>
          </div>
        )}

        {/* Duration Badge */}
        {mode === "manual" && durationLabel && (
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/5 rounded-full text-primary text-xs font-bold">
              <Clock className="w-3 h-3" />
              {durationLabel}
            </div>
          </div>
        )}

        {/* Category */}
        <div className="space-y-1.5 flex flex-col justify-end">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category</label>
          <div className="grid grid-cols-3 gap-2">
            {CATEGORIES.map((cat) => (
              <label
                key={cat}
                className="relative flex items-center justify-center cursor-pointer"
              >
                <input
                  {...register("category")}
                  type="radio"
                  value={cat}
                  className="sr-only peer"
                />
                <span className={`w-full text-center py-2 px-2 rounded-xl text-xs font-bold border-2 border-outline-variant/20 text-slate-500 peer-checked:bg-opacity-10 transition-all cursor-pointer hover:border-black/10 ${mode === "timer" ? "peer-checked:border-secondary peer-checked:bg-secondary/5 peer-checked:text-secondary" : "peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary"}`}>
                  {cat}
                </span>
              </label>
            ))}
          </div>
          {errors.category && <p className="text-[10px] text-error font-semibold">{errors.category.message}</p>}
        </div>

        {/* Task Name with Searchable Dropdown */}
        <div className="space-y-1.5 relative">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between gap-1">
             <div className="flex items-center gap-1">
              <Link2 className="w-3 h-3" /> Task / Activity Name
             </div>
             {assignedTasks.length > 0 && (
               <span className="text-[9px] text-primary/60 font-black">({assignedTasks.length} Assigned)</span>
             )}
          </label>
          <div className="relative">
            <input
              {...register("taskName")}
              type="text"
              autoComplete="off"
              onFocus={() => setShowTasks(true)}
              onBlur={() => setTimeout(() => setShowTasks(false), 200)}
              placeholder={isAdmin ? "e.g. System Audit" : "Search or enter task name..."}
              className={`w-full bg-surface-container-low border-2 border-transparent rounded-xl text-sm py-3 px-4 focus:ring-2 outline-none transition-all font-medium placeholder:text-slate-400 ${mode === "timer" ? "focus:ring-secondary/20 focus:border-secondary" : "focus:ring-primary/20 focus:border-primary"}`}
            />
            {showTasks && filteredSelection.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-outline-variant/10 z-50 max-h-48 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-2 space-y-1">
                  <div className="px-3 py-1.5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Your Assigned Tasks</div>
                  {filteredSelection.map(task => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => handleTaskSelect(task)}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-primary/5 flex items-center justify-between group transition-all"
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{task.title}</span>
                        <span className="text-[10px] text-slate-400 font-medium">{task.category}</span>
                      </div>
                      <PlusCircle className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          {errors.taskName && <p className="text-[10px] text-error font-semibold">{errors.taskName.message}</p>}
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <AlignLeft className="w-3 h-3" /> Description
          </label>
          <textarea
            {...register("description")}
            rows={3}
            placeholder={isAdmin ? "Context for admin audit..." : "What did you work on? Be specific for a better EOD report."}
            className={`w-full bg-surface-container-low border-2 border-transparent rounded-xl text-sm py-3 px-4 focus:ring-2 outline-none transition-all resize-none font-medium placeholder:text-slate-400 ${mode === "timer" ? "focus:ring-secondary/20 focus:border-secondary" : "focus:ring-primary/20 focus:border-primary"}`}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting || submitted || (mode === "timer" && !!(user && activeTimer[user.id]))}
          className={`w-full py-4 text-white rounded-xl font-bold shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 ${mode === "timer" ? "bg-gradient-to-r from-secondary to-secondary/80 shadow-secondary/20" : "primary-gradient shadow-primary/20"}`}
        >
          {submitted && mode === "manual" ? (
            <>
              <CheckCircle2 className="w-5 h-5 animate-in zoom-in" />
              {isAdmin ? "Admin Log Added!" : "Entry Added!"}
            </>
          ) : mode === "timer" ? (
            <>
              <Play className="w-5 h-5" />
              {user && activeTimer[user.id] ? "Timer Already Running" : (isAdmin ? "Start Admin Timer" : "Start Live Timer")}
            </>
          ) : (
            <>
              <PlusCircle className="w-5 h-5" />
              {durationLabel ? `Log ${durationLabel} ${isAdmin ? "Admin Work" : "Activity"}` : `Log ${isAdmin ? "Admin Work" : "Activity"}`}
            </>
          )}
        </button>
      </form>
    </section>
  );
}
