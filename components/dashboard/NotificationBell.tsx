"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, CheckCheck, Trash2, ClipboardList, FileCheck, FileX, Info } from "lucide-react";
import { useNotificationStore, Notification, NotificationKind } from "@/stores/notificationStore";
import { useAuth } from "@/components/auth/AuthProvider";
import Link from "next/link";
import { cn } from "@/lib/utils";

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function kindIcon(kind: NotificationKind) {
  const base = "w-5 h-5";
  switch (kind) {
    case "task_assigned":   return <ClipboardList className={cn(base, "text-primary")} />;
    case "report_approved": return <FileCheck className={cn(base, "text-green-600")} />;
    case "report_rejected": return <FileX className={cn(base, "text-error")} />;
    case "report_submitted":return <FileCheck className={cn(base, "text-orange-500")} />;
    default:                return <Info className={cn(base, "text-slate-400")} />;
  }
}

function kindBg(kind: NotificationKind): string {
  switch (kind) {
    case "task_assigned":   return "bg-primary/10";
    case "report_approved": return "bg-green-50";
    case "report_rejected": return "bg-red-50";
    case "report_submitted":return "bg-orange-50";
    default:                return "bg-slate-100";
  }
}

function NotifItem({ notif, onRead }: { notif: Notification; onRead: () => void }) {
  const inner = (
    <div
      className={cn(
        "px-5 py-4 flex items-start gap-4 transition-colors hover:bg-surface-container-low/50 cursor-pointer border-l-2",
        notif.isRead ? "border-transparent" : "border-primary"
      )}
      onClick={onRead}
    >
      <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 mt-0.5", kindBg(notif.kind))}>
        {kindIcon(notif.kind)}
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn("text-sm font-bold text-on-surface leading-tight", !notif.isRead && "text-primary")}>{notif.title}</p>
        <p className="text-xs text-slate-500 font-medium mt-1 leading-snug line-clamp-2">{notif.body}</p>
        <p className="text-[10px] font-bold text-slate-400 mt-1.5 uppercase tracking-wider">{timeAgo(notif.createdAt)}</p>
      </div>
      {!notif.isRead && (
        <div className="w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0 mt-2" />
      )}
    </div>
  );

  if (notif.href) {
    return <Link href={notif.href}>{inner}</Link>;
  }
  return <div>{inner}</div>;
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const { notifications, markRead, markAllRead, clearAll } = useNotificationStore();

  const userId = user?.id || "";
  const userNotifs = notifications[userId] || [];
  const unreadCount = userNotifs.filter((n) => !n.isRead).length;

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div className="relative" ref={panelRef}>
      {/* Bell button */}
      <button
        id="notification-bell-btn"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "p-2 rounded-full transition-all relative",
          open ? "bg-primary/10 text-primary" : "text-slate-500 hover:bg-slate-100 hover:text-primary"
        )}
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 min-w-[8px] h-[8px] bg-error rounded-full border-2 border-white shadow-sm" />
        )}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          className="absolute right-0 top-12 w-80 bg-surface-container-lowest rounded-3xl shadow-2xl shadow-black/10 border border-outline-variant/15 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
          role="dialog"
          aria-label="Notifications panel"
        >
          {/* Header */}
          <div className="px-5 py-4 flex items-center justify-between border-b border-outline-variant/10">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-black text-on-surface">Notifications</h3>
              {unreadCount > 0 && (
                <span className="text-[10px] font-black text-white bg-primary px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  onClick={() => markAllRead(userId)}
                  className="p-1.5 hover:bg-surface-container-low rounded-lg transition-colors text-slate-400 hover:text-primary"
                  title="Mark all as read"
                >
                  <CheckCheck className="w-4 h-4" />
                </button>
              )}
              {userNotifs.length > 0 && (
                <button
                  onClick={() => clearAll(userId)}
                  className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-slate-400 hover:text-error"
                  title="Clear all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Notification list */}
          <div className="max-h-[380px] overflow-y-auto divide-y divide-outline-variant/10">
            {userNotifs.length === 0 ? (
              <div className="py-12 flex flex-col items-center gap-3 text-center px-6">
                <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center">
                  <Bell className="w-6 h-6 text-slate-300" />
                </div>
                <p className="text-sm font-bold text-slate-400">All caught up!</p>
                <p className="text-xs text-slate-400">No notifications at the moment.</p>
              </div>
            ) : (
              userNotifs.map((n) => (
                <NotifItem
                  key={n.id}
                  notif={n}
                  onRead={() => {
                    markRead(userId, n.id);
                  }}
                />
              ))
            )}
          </div>

          {/* Footer */}
          {userNotifs.length > 0 && (
            <div className="px-5 py-3 border-t border-outline-variant/10 text-center">
              <button
                onClick={() => setOpen(false)}
                className="text-[11px] font-bold text-primary hover:underline underline-offset-2"
              >
                Close
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
