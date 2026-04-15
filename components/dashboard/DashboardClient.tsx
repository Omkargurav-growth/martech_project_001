"use client";

import { Activity, Clock, FileText, Flame, ArrowRight, Play, MoreHorizontal, History, CheckCircle2, XCircle, Building2, Users, Layers, ShieldCheck, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMockDataStore, Task, LogEntry, EodReport } from "@/stores/mockDataStore";
import { UserRole } from "@/lib/mockAuth";
import Link from "next/link";
import { useState, useEffect } from "react";

interface DashboardClientProps {
  user: {
    id: string;
    name: string;
    role: UserRole;
    email?: string;
  };
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const { tasks, logs, reports, startTimer, activeTimer, updateReportStatus, profiles, organizations, companies } = useMockDataStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const userTasks = tasks.filter(t => t.assignedTo === user.id || user.role === "Super Admin");
  const userLogs = logs.filter(l => l.userId === user.id);
  const userReports = reports.filter(r => r.userId === user.id);
  
  // Pending reports for Managers/Supervisors/Admins
  const pendingReports = reports.filter(r => r.status === "Submitted" && (user.role === "Manager" || user.role === "Supervisor" || user.role === "Super Admin"));

  // Team Active Timers (for Managers/Admins)
  const activeTeamMembers = Object.entries(activeTimer)
    .filter(([userId, timer]) => timer !== null && userId !== user.id)
    .map(([userId, timer]) => ({
      userId,
      userName: profiles[userId]?.name || "Unknown User",
      ...timer!
    }));

  const isTimerRunning = !!activeTimer[user.id];
  const role = user.role?.toUpperCase();
  const isAdmin = role === "SUPER ADMIN";
  const isManager = role === "MANAGER";
  const isSupervisor = role === "SUPERVISOR";
  const isAdminOrManager = isAdmin || isManager || isSupervisor;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header Section */}
      <div className="space-y-1">
        <h1 className="text-2xl font-headline font-extrabold text-on-surface">Welcome back, {user.name.split(' ')[0]}!</h1>
        <p className="text-sm text-slate-500 font-medium">
          {user.role} • {new Date().toLocaleDateString("en-US", { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isAdmin ? (
          <>
            <Card 
              label="Total Organizations" 
              value={organizations.length.toString().padStart(2, '0')} 
              icon={<Building2 className="w-4 h-4 text-primary" />}
            />
            <Card 
              label="Global Members" 
              value={Object.keys(profiles).length.toString().padStart(2, '0')} 
              icon={<Users className="w-4 h-4 text-primary" />}
            />
            <Card 
              label="Active Companies" 
              value={companies.length.toString().padStart(2, '0')} 
              icon={<Layers className="w-4 h-4 text-primary" />}
            />
            <Card 
              label="System Health" 
              value="Optimal" 
              icon={<ShieldCheck className="w-4 h-4 text-green-500" />}
              trend="100%"
            />
          </>
        ) : (
          <>
            <Card 
              label="Hours Logged" 
              value={`${(userLogs.reduce((sum, l) => sum + l.durationMinutes, 0) / 60).toFixed(1)}h`} 
              subValue="/ 40h"
              icon={<Clock className="w-4 h-4 text-primary" />}
              trend="+12%"
            />
            <Card 
              label="Active Tasks" 
              value={userTasks.filter(t => t.status === "In Progress" || t.status === "Todo").length.toString().padStart(2, '0')} 
              icon={<Activity className="w-4 h-4 text-primary" />}
            />
            <Card 
              label="EOD Status" 
              value={userReports.some(r => r.date === new Date().toISOString().split('T')[0]) ? "Submitted" : "Pending"} 
              icon={<div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></div>}
              action={<Link href="/eod-report" className="text-[10px] font-bold text-primary flex items-center gap-1">Submit Now <ArrowRight className="w-3 h-3" /></Link>}
            />
            <Card 
              label="Work Streak" 
              value="12" 
              subValue="Days"
              icon={<Flame className="w-4 h-4 text-tertiary fill-tertiary" />}
              borderClass="border-l-4 border-l-tertiary"
            />
          </>
        )}
      </section>

      {/* Admin Specific Sections */}
      {isAdmin ? (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-headline font-extrabold text-on-surface uppercase tracking-tight">Organization Health</h2>
            <Link href="/organization" className="text-primary text-xs font-bold hover:underline">Manage All Organizations</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {organizations.map(org => {
              const orgMemberCount = Object.values(profiles).filter(p => p.organizationId === org.id).length;
              return (
                <div key={org.id} className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/10 shadow-sm flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary font-black">
                      {org.name.charAt(0)}
                    </div>
                    <span className="px-2 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase">Active</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface">{org.name}</h3>
                    <p className="text-xs text-slate-400">gmg.{org.slug}.com</p>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/5 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-slate-300" />
                      <span className="text-xs font-bold text-slate-500">{orgMemberCount} Members</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <>
          {/* Team Reports Pending (Managers/Supervisors only) */}
          {(isManager || isSupervisor) && pendingReports.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-headline font-extrabold text-on-surface">Team Reports Awaiting Approval</h2>
                <Link href="/approvals" className="text-primary text-xs font-bold hover:underline">View All Approvals</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {pendingReports.map(report => (
                   <div key={report.id} className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex items-center justify-between">
                     <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                         {profiles[report.userId]?.name.charAt(0).toUpperCase() || "U"}
                       </div>
                       <div>
                         <p className="text-sm font-bold text-on-surface">Report from {profiles[report.userId]?.name || "User " + report.userId.slice(-4)}</p>
                         <p className="text-[10px] text-slate-500">{report.totalHours}h logged • {report.date}</p>
                       </div>
                     </div>
                     <div className="flex gap-2">
                       <button 
                         onClick={() => updateReportStatus(report.id, "Approved")}
                         className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                       >
                         <CheckCircle2 className="w-5 h-5" />
                       </button>
                       <button 
                         onClick={() => updateReportStatus(report.id, "Rejected", "Needs more detail.")}
                         className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                       >
                         <XCircle className="w-5 h-5" />
                       </button>
                     </div>
                   </div>
                 ))}
              </div>
            </section>
          )}

          {/* Active Tasks Panel */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-headline font-extrabold text-on-surface">My Active Tasks</h2>
              <Link href="/tasks" className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                View All Tasks <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            
            <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
              {userTasks.map(task => (
                <div key={task.id} className="min-w-[320px] bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <span className="px-2 py-1 rounded bg-primary/5 text-primary text-[10px] font-bold uppercase">{task.category}</span>
                    <MoreHorizontal className="w-4 h-4 text-slate-300 cursor-pointer" />
                  </div>
                  <h3 className="text-base font-bold text-on-surface mb-2">{task.title}</h3>
                  <p className="text-xs text-on-surface-variant mb-6 line-clamp-2 leading-relaxed">{task.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                    <div className="flex items-center gap-2 text-primary">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-black tabular-nums">
                        {activeTimer[user.id]?.taskName === task.title ? "Timer Running..." : "00:00:00"}
                      </span>
                    </div>
                    <button 
                      onClick={() => startTimer(user.id, task.title, task.category, task.description)}
                      disabled={isTimerRunning}
                      className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20 hover:scale-110 transition-transform disabled:opacity-50 disabled:grayscale"
                    >
                      <Play className="w-3 h-3 fill-white" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Recent Activity (Not for Super Admin per PRD) */}
      {!isAdmin && (
        <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden">
          <div className="px-6 py-4 flex items-center justify-between border-b border-outline-variant/10">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-headline font-extrabold text-on-surface uppercase tracking-wider">Recent EOD Reports</h3>
            </div>
            <button className="text-[10px] font-bold text-slate-400 hover:text-primary transition-colors">View History</button>
          </div>
          <div className="divide-y divide-outline-variant/10">
            {userReports.length > 0 ? userReports.map((report) => (
              <div key={report.id} className="px-6 py-4 flex items-center justify-between hover:bg-surface-container-low/20 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center">
                    <FileText className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface">{report.date} — Daily Log</p>
                    <p className="text-[10px] font-medium text-slate-500">Total {report.totalHours} hours logged • {report.tasksCompleted} tasks completed</p>
                  </div>
                </div>
                <div className={cn(
                  "text-[10px] font-black uppercase tracking-widest", 
                  report.status === "Approved" ? "text-green-600" : report.status === "Rejected" ? "text-red-500" : "text-primary"
                )}>
                  {report.status}
                </div>
              </div>
            )) : (
              <div className="px-6 py-10 text-center text-slate-400 text-sm font-medium">
                No reports found. Complete your daily log to submit a report.
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

function Card({ label, value, subValue, icon, action, trend, borderClass }: any) {
  return (
    <div className={cn("bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm transition-all hover:shadow-md h-32 flex flex-col justify-between", borderClass)}>
      <div className="flex justify-between items-start">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        {icon}
      </div>
      <div className="flex items-end justify-between">
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-headline font-black text-on-surface">{value}</p>
          {subValue && <span className="text-sm text-slate-400 font-bold">{subValue}</span>}
        </div>
        {trend && <div className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">{trend}</div>}
        {action}
      </div>
    </div>
  );
}
