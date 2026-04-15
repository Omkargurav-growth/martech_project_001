import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { UserRole } from "@/lib/mockAuth";

export type LogCategory = "Design" | "Development" | "Meeting" | "Planning" | "Review" | "Other";
export type TaskStatus = "Todo" | "In Progress" | "In Review" | "Completed";
export type ReportStatus = "Draft" | "Submitted" | "Approved" | "Rejected";

export interface Organization {
  id: string;
  name: string;
  slug: string;
}

export interface Company {
  id: string;
  name: string;
  orgId: string;
}

export interface Department {
  id: string;
  name: string;
  companyId: string;
  type: "Sales" | "Marketing" | "Design" | "Development" | "Operations" | "HR" | "Finance" | "Other";
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  organizationId?: string;
  companyId?: string;
  departmentId?: string;
}

export interface LogEntry {
  id: string;
  userId: string;
  date: string; // ISO Date YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string;   // HH:MM
  category: LogCategory;
  taskName: string;
  description: string;
  isTimer?: boolean;
  durationMinutes: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  category: LogCategory;
  assignedTo: string; // userId
  assignedBy: string; // userId
  dueDate: string;
  createdAt: string;
}

export interface EodReport {
  id: string;
  userId: string;
  date: string;
  totalHours: number;
  tasksCompleted: number;
  notes: string;
  status: ReportStatus;
  feedback?: string;
  submittedAt?: string;
}

export interface ActiveTimerData {
  startTime: string; // ISO string
  taskName: string;
  category: LogCategory;
  description: string;
}

interface MockDataState {
  organizations: Organization[];
  companies: Company[];
  departments: Department[];
  tasks: Task[];
  logs: LogEntry[];
  reports: EodReport[];
  profiles: Record<string, UserProfile>;
  activeTimer: (Record<string, ActiveTimerData | null>); // userId -> timer
  
  // Actions
  addOrganization: (org: Omit<Organization, "id">) => void;
  addCompany: (company: Omit<Company, "id">) => void;
  addDepartment: (dept: Omit<Department, "id">) => void;
  
  addTask: (task: Omit<Task, "id" | "createdAt">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  
  addLog: (log: Omit<LogEntry, "id" | "durationMinutes">) => void;
  removeLog: (id: string) => void;
  
  submitReport: (report: Omit<EodReport, "id" | "status" | "submittedAt">) => void;
  updateReportStatus: (id: string, status: ReportStatus, feedback?: string) => void;
  
  updateProfile: (id: string, updates: Partial<UserProfile>) => void;
  
  startTimer: (userId: string, taskName: string, category: LogCategory, description: string) => void;
  stopTimer: (userId: string) => void;
  cancelTimer: (userId: string) => void;
}

// Helper functions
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

export const useMockDataStore = create<MockDataState>()(
  persist(
    (set, get) => ({
      organizations: [
        { id: "org-1", name: "Ginger Media Group", slug: "gingermedia" }
      ],
      companies: [
        { id: "comp-1", name: "Ginger Digital", orgId: "org-1" },
        { id: "comp-2", name: "Ginger Events", orgId: "org-1" }
      ],
      departments: [
        { id: "dept-1", name: "Marketing", companyId: "comp-1", type: "Marketing" },
        { id: "dept-2", name: "Development", companyId: "comp-1", type: "Development" },
        { id: "dept-3", name: "Sales", companyId: "comp-2", type: "Sales" }
      ],
      tasks: [
        { id: "t1", title: "Design System Documentation V2", description: "Update brand anchors", status: "In Progress", category: "Design", assignedTo: "mock_user_1", assignedBy: "mock_user_1", dueDate: "2024-10-30", createdAt: "2024-10-20" },
        { id: "t2", title: "Mobile App User Testing", description: "Review feedback logs", status: "Todo", category: "Other", assignedTo: "mock_user_4", assignedBy: "mock_user_3", dueDate: "2024-10-25", createdAt: "2024-10-21" },
        { id: "t3", title: "Marketing Campaign Review", description: "Audit current performance", status: "In Review", category: "Review", assignedTo: "mock_user_3", assignedBy: "mock_user_2", dueDate: "2024-11-05", createdAt: "2024-10-22" },
        { id: "t4", title: "Performance Optimization", description: "Optimize database queries", status: "Todo", category: "Development", assignedTo: "mock_user_5", assignedBy: "mock_user_3", dueDate: "2024-11-01", createdAt: "2024-10-23" },
        { id: "t5", title: "System Security Audit", description: "Review firewall rules", status: "In Progress", category: "Review", assignedTo: "mock_user_1", assignedBy: "mock_user_1", dueDate: "2024-11-10", createdAt: "2024-10-24" },
      ],
      logs: [],
      reports: [],
      profiles: {
        "mock_user_1": { id: "mock_user_1", name: "Samantha Admin", email: "admin@dailypulse.com", role: "Super Admin" },
        "mock_user_2": { id: "mock_user_2", name: "Marcus Supervisor", email: "supervisor@dailypulse.com", role: "Supervisor", organizationId: "org-1" },
        "mock_user_3": { id: "mock_user_3", name: "Laura Manager", email: "manager@dailypulse.com", role: "Manager", organizationId: "org-1", companyId: "comp-1", departmentId: "dept-1" },
        "mock_user_4": { id: "mock_user_4", name: "Ethan Employee", email: "employee@dailypulse.com", role: "Employee", organizationId: "org-1", companyId: "comp-1", departmentId: "dept-1" },
        "mock_user_5": { id: "mock_user_5", name: "Chloe Intern", email: "intern@dailypulse.com", role: "Intern", organizationId: "org-1", companyId: "comp-1", departmentId: "dept-1" },
      },
      activeTimer: {},

      addOrganization: (org) => set((state) => ({
        organizations: [...state.organizations, { ...org, id: `org-${Date.now()}` }]
      })),

      addCompany: (company) => set((state) => ({
        companies: [...state.companies, { ...company, id: `comp-${Date.now()}` }]
      })),

      addDepartment: (dept) => set((state) => ({
        departments: [...state.departments, { ...dept, id: `dept-${Date.now()}` }]
      })),

      addTask: (task) => set((state) => ({
        tasks: [...state.tasks, { ...task, id: `task-${Date.now()}`, createdAt: new Date().toISOString() }]
      })),

      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t)
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(t => t.id !== id)
      })),

      addLog: (log) => {
        const duration = calcDuration(log.startTime, log.endTime);
        set((state) => ({
          logs: [...state.logs, { ...log, id: `log-${Date.now()}`, durationMinutes: duration }]
            .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
        }));
      },

      removeLog: (id) => set((state) => ({
        logs: state.logs.filter(l => l.id !== id)
      })),

      submitReport: (report) => set((state) => ({
        reports: [...state.reports, { ...report, id: `rep-${Date.now()}`, status: "Submitted", submittedAt: new Date().toISOString() }]
      })),

      updateReportStatus: (id, status, feedback) => set((state) => ({
        reports: state.reports.map(r => r.id === id ? { ...r, status, feedback } : r)
      })),

      updateProfile: (id, updates) => set((state) => ({
        profiles: {
          ...state.profiles,
          [id]: { ...state.profiles[id], ...updates }
        }
      })),

      startTimer: (userId, taskName, category, description) => set((state) => ({
        activeTimer: {
          ...state.activeTimer,
          [userId]: { startTime: new Date().toISOString(), taskName, category, description }
        }
      })),

      stopTimer: (userId) => {
        const timer = get().activeTimer[userId];
        if (!timer) return;
        
        const endDate = new Date();
        const endTimeStr = dateToTimeString(endDate);
        const startTimeStr = dateToTimeString(new Date(timer.startTime));
        const todayStr = endDate.toISOString().split("T")[0];

        get().addLog({
          userId,
          date: todayStr,
          startTime: startTimeStr,
          endTime: endTimeStr,
          category: timer.category,
          taskName: timer.taskName,
          description: timer.description,
          isTimer: true,
        });

        set((state) => {
          const newTimers = { ...state.activeTimer };
          delete newTimers[userId];
          return { activeTimer: newTimers };
        });
      },

      cancelTimer: (userId) => set((state) => {
        const newTimers = { ...state.activeTimer };
        delete newTimers[userId];
        return { activeTimer: newTimers };
      }),
    }),
    {
      name: "dailypulse-unified-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
