"use client";

import { Search, Settings, LogOut } from "lucide-react";
import { signOut } from "@/app/auth/actions";
import { useState } from "react";
import NotificationBell from "@/components/dashboard/NotificationBell";
import Link from "next/link";

interface TopbarProps {
  user?: {
    name: string;
    role: string;
    avatar?: string;
  };
}

export default function Topbar({ user }: TopbarProps) {
  const [isSignOutLoading, setIsSignOutLoading] = useState(false);

  const handleSignOut = async () => {
    setIsSignOutLoading(true);
    await signOut();
  };

  return (
    <header className="w-full h-16 flex items-center justify-between px-8 pl-16 lg:pl-8 bg-surface-container-lowest z-10 sticky top-0 border-b border-outline-variant/10">
      {/* Left: Hamburger (mobile) + Search */}
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400 outline-none"
            placeholder="Search tasks, reports or logs..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Notification Bell */}
        <NotificationBell />

        {/* Settings shortcut */}
        <Link
          href="/settings"
          className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors group"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5 group-hover:text-primary transition-colors" />
        </Link>

        <div className="h-8 w-[1px] bg-outline-variant/20" />

        {/* User Profile + Sign Out */}
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-on-surface">{user?.name || "Alex Thompson"}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{user?.role || "Employee"}</p>
          </div>

          <div className="relative group">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border-2 border-white shadow-sm ring-2 ring-primary/5 cursor-pointer">
              <img
                className="w-full h-full object-cover"
                alt="Profile"
                src={user?.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"}
              />
            </div>

            {/* Sign Out Dropdown */}
            <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-xl border border-outline-variant/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-30 overflow-hidden">
              <button
                onClick={handleSignOut}
                disabled={isSignOutLoading}
                className="w-full px-4 py-3 flex items-center gap-3 text-sm font-medium text-error hover:bg-error/5 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>{isSignOutLoading ? "Signing out..." : "Sign Out"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
