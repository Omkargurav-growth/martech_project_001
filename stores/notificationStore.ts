import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type NotificationKind = 
  | "task_assigned" 
  | "report_approved" 
  | "report_rejected" 
  | "report_submitted"
  | "system";

export interface Notification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string; // ISO string
  href?: string;
}

interface NotificationState {
  notifications: Record<string, Notification[]>; // keyed by userId
  
  addNotification: (userId: string, n: Omit<Notification, "id" | "isRead" | "createdAt">) => void;
  markRead: (userId: string, id: string) => void;
  markAllRead: (userId: string) => void;
  clearAll: (userId: string) => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set) => ({
      notifications: {
        // Seed some notifications for employees/managers
        "mock_user_4": [
          {
            id: "n1",
            kind: "task_assigned",
            title: "New Task Assigned",
            body: "Laura Manager assigned you \"Mobile App User Testing\".",
            isRead: false,
            createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
            href: "/tasks",
          },
          {
            id: "n2",
            kind: "system",
            title: "Welcome to DailyPulse",
            body: "Start your day by logging your first task timer.",
            isRead: false,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
            href: "/daily-log",
          },
        ],
        "mock_user_3": [
          {
            id: "n3",
            kind: "report_submitted",
            title: "EOD Report Submitted",
            body: "Ethan Employee submitted their EOD report for your review.",
            isRead: false,
            createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
            href: "/approvals",
          },
        ],
        "mock_user_1": [
          {
            id: "n4",
            kind: "report_submitted",
            title: "3 Reports Pending Approval",
            body: "EOD reports from your team are awaiting review.",
            isRead: false,
            createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
            href: "/approvals",
          },
        ],
      },

      addNotification: (userId, n) =>
        set((state) => {
          const existing = state.notifications[userId] || [];
          const newNotif: Notification = {
            ...n,
            id: `notif-${Date.now()}`,
            isRead: false,
            createdAt: new Date().toISOString(),
          };
          return {
            notifications: {
              ...state.notifications,
              [userId]: [newNotif, ...existing].slice(0, 20), // cap at 20
            },
          };
        }),

      markRead: (userId, id) =>
        set((state) => ({
          notifications: {
            ...state.notifications,
            [userId]: (state.notifications[userId] || []).map((n) =>
              n.id === id ? { ...n, isRead: true } : n
            ),
          },
        })),

      markAllRead: (userId) =>
        set((state) => ({
          notifications: {
            ...state.notifications,
            [userId]: (state.notifications[userId] || []).map((n) => ({
              ...n,
              isRead: true,
            })),
          },
        })),

      clearAll: (userId) =>
        set((state) => ({
          notifications: {
            ...state.notifications,
            [userId]: [],
          },
        })),
    }),
    {
      name: "dailypulse-notifications",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
