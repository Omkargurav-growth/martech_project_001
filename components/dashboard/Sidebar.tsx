"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Edit3,
  FileText,
  Settings,
  HelpCircle,
  Plus,
  Activity,
  ListTodo,
  FileCheck,
  BarChart3,
  Users,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { UserRole } from "@/lib/mockAuth";
import { useState, useEffect } from "react";

interface NavItem {
  name: string;
  href: string;
  icon: any;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { name: "Dashboard",     href: "/",            icon: LayoutDashboard, roles: ["Super Admin", "Supervisor", "Manager", "Employee", "Intern"] },
  { name: "Tasks",         href: "/tasks",        icon: ListTodo,        roles: ["Supervisor", "Manager", "Employee", "Intern"] },
  { name: "Daily Log",     href: "/daily-log",    icon: Edit3,           roles: ["Manager", "Employee", "Intern"] },
  { name: "EOD Report",    href: "/eod-report",   icon: FileText,        roles: ["Manager", "Employee", "Intern"] },
  { name: "Approvals",     href: "/approvals",    icon: FileCheck,       roles: ["Supervisor", "Manager"] },
  { name: "Reports",       href: "/reports",      icon: BarChart3,       roles: ["Super Admin", "Supervisor"] },
  { name: "Organization",  href: "/organization", icon: Settings,        roles: ["Super Admin"] },
  { name: "Team Directory",href: "/users",        icon: Users,           roles: ["Super Admin"] },
  { name: "Audit Log",     href: "/audit",        icon: ShieldCheck,     roles: ["Super Admin"] },
];

function SidebarContent({
  userRole,
  onClose,
}: {
  userRole: UserRole;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const filteredNavItems = navItems.filter((item) => item.roles.includes(userRole));

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 mb-8 mt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Activity className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-black text-primary leading-tight">DailyPulse</h1>
            <p className="text-[10px] font-medium text-slate-500 tracking-tight uppercase">Workforce Portal</p>
          </div>
        </div>
        {/* Close button — mobile only */}
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-xl hover:bg-white/50 text-slate-500 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-1 px-4" role="navigation" aria-label="Main navigation">
        {filteredNavItems.map((item) => {
          const isActive = pathname === item.href;
          const displayName =
            item.name === "Daily Log" && userRole === "Super Admin" ? "Admin Log" : item.name;

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive
                  ? "bg-white text-primary font-bold shadow-sm shadow-black/5 translate-x-1"
                  : "text-slate-600 hover:bg-white/50 hover:translate-x-1"
              )}
            >
              <item.icon
                className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-primary" : "text-slate-400 group-hover:text-primary")}
              />
              <span className="text-sm tracking-tight">{displayName}</span>
            </Link>
          );
        })}
      </nav>

      {/* CTA button */}
      {userRole !== "Super Admin" && (
        <div className="px-4 mt-auto">
          <Link
            href="/daily-log"
            onClick={onClose}
            className="w-full py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:scale-[0.98] transition-all duration-200 group"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            <span>New Entry</span>
          </Link>
        </div>
      )}

      {/* Footer links */}
      <div
        className={cn(
          "px-4 flex flex-col gap-1 border-t border-outline-variant/10 pt-4 pb-6",
          userRole === "Super Admin" ? "mt-auto" : "mt-6"
        )}
      >
        <Link
          href="/settings"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-primary transition-colors text-sm font-medium"
        >
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </Link>
        <Link
          href="/help"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-primary transition-colors text-sm font-medium"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Help Center</span>
        </Link>
      </div>
    </div>
  );
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-600 hover:text-primary transition-colors"
      aria-label="Open navigation menu"
    >
      <Menu className="w-5 h-5" />
    </button>
  );
}

export default function Sidebar({ userRole = "Employee" }: { userRole?: UserRole }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* ─── Desktop Sidebar (fixed, always visible ≥ lg) ─── */}
      <aside className="hidden lg:flex h-screen w-64 fixed left-0 top-0 bg-[#f2f4f6] flex-col z-20 border-r border-outline-variant/5">
        <SidebarContent userRole={userRole} />
      </aside>

      {/* ─── Mobile Hamburger Button (injected via Topbar) ─── */}
      {/* Rendered as a portal-like element at top-left on small screens */}
      <div className="lg:hidden fixed top-0 left-0 z-30 h-16 flex items-center px-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-xl hover:bg-slate-100 text-slate-600 hover:text-primary transition-colors"
          aria-label="Open navigation menu"
          id="sidebar-mobile-open-btn"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* ─── Mobile Drawer ─── */}
      {/* Backdrop */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-in fade-in duration-200"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Drawer panel */}
      <aside
        className={cn(
          "lg:hidden fixed left-0 top-0 h-full w-72 bg-[#f2f4f6] z-50 flex flex-col border-r border-outline-variant/5 shadow-2xl transition-transform duration-300 ease-in-out",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-label="Mobile navigation"
      >
        <SidebarContent userRole={userRole} onClose={() => setMobileOpen(false)} />
      </aside>
    </>
  );
}
