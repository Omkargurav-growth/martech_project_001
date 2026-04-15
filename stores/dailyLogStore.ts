import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type LogCategory = "Design" | "Development" | "Meeting" | "Planning" | "Review" | "Other";

export interface LogEntry {
  id: string;
  startTime: string; // HH:MM
  endTime: string;   // HH:MM
  category: LogCategory;
  taskName: string;
  description: string;
  isTimer?: boolean;
  durationMinutes: number;
}

export interface ActiveTimerData {
  startTime: string; // ISO string representing exact start instance
  taskName: string;
  category: LogCategory;
  description: string;
}

interface DailyLogState {
  entries: LogEntry[];
  activeTimer: ActiveTimerData | null;
  addEntry: (entry: Omit<LogEntry, "id" | "durationMinutes">) => void;
  removeEntry: (id: string) => void;
  getTotalLoggedMinutes: () => number;
  getUnloggedMinutes: () => number;
  
  startTimer: (taskName: string, category: LogCategory, description: string) => void;
  stopTimer: () => void;
  cancelTimer: () => void;
}

function dateToTimeString(date: Date): string {
  const h = date.getHours().toString().padStart(2, "0");
  const m = date.getMinutes().toString().padStart(2, "0");
  return `${h}:${m}`;
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function calcDuration(start: string, end: string): number {
  return Math.max(0, timeToMinutes(end) - timeToMinutes(start));
}

// Seed with mock entries so the page isn't empty on load
const seedEntries: LogEntry[] = [
  {
    id: "seed-1",
    startTime: "08:00",
    endTime: "10:00",
    category: "Design",
    taskName: "UI Concept - Dashboard",
    description: "Iterating on tonal architecture for clarity dashboard.",
    isTimer: false,
    durationMinutes: 120,
  },
  {
    id: "seed-2",
    startTime: "10:00",
    endTime: "11:00",
    category: "Meeting",
    taskName: "Weekly Sync",
    description: "Sprint planning and team alignment.",
    isTimer: false,
    durationMinutes: 60,
  },
  {
    id: "seed-3",
    startTime: "11:30",
    endTime: "14:00",
    category: "Development",
    taskName: "Component Library Coding",
    description: "Refactoring Tailwind config for semantic mapping.",
    isTimer: true,
    durationMinutes: 150,
  },
];

export const useDailyLogStore = create<DailyLogState>()(
  persist(
    (set, get) => ({
      entries: seedEntries,
      activeTimer: null,

      addEntry: (entry) => {
        const duration = calcDuration(entry.startTime, entry.endTime);
        set((state) => ({
          entries: [
            ...state.entries,
            {
              ...entry,
              id: `entry-${Date.now()}`,
              durationMinutes: duration,
            },
          ].sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime)),
        }));
      },

      removeEntry: (id) => {
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== id),
        }));
      },

      getTotalLoggedMinutes: () => {
        return get().entries.reduce((sum, e) => sum + e.durationMinutes, 0);
      },

      getUnloggedMinutes: () => {
        const workdayMinutes = 8 * 60;
        const logged = get().entries.reduce((sum, e) => sum + e.durationMinutes, 0);
        return Math.max(0, workdayMinutes - logged);
      },

      startTimer: (taskName, category, description) => {
        set({
          activeTimer: {
            startTime: new Date().toISOString(),
            taskName,
            category,
            description,
          },
        });
      },

      stopTimer: () => {
        const { activeTimer, addEntry } = get();
        if (!activeTimer) return;

        const endDate = new Date();
        const endTimeStr = dateToTimeString(endDate);
        const startTimeStr = dateToTimeString(new Date(activeTimer.startTime));

        addEntry({
          startTime: startTimeStr,
          endTime: endTimeStr,
          category: activeTimer.category,
          taskName: activeTimer.taskName,
          description: activeTimer.description,
          isTimer: true,
        });

        set({ activeTimer: null });
      },

      cancelTimer: () => {
        set({ activeTimer: null });
      },
    }),
    {
      name: "dailypulse-log-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
