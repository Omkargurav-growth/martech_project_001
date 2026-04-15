"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import { 
  ShieldCheck, 
  Search, 
  History,
  Info,
  UserCheck,
  Building,
  Key
} from "lucide-react";
import { cn } from "@/lib/utils";
import { redirect } from "next/navigation";

export default function AuditPage() {
  const { user, loading } = useAuth();

  if (!loading && !user) redirect("/login");
  
  const role = user?.role?.toUpperCase();
  const hasAccess = role === "SUPER ADMIN" || role === "SUPERVISOR";

  if (!loading && !hasAccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-surface-container-lowest rounded-3xl border border-outline-variant/10 shadow-sm text-center px-6">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <ShieldCheck className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-2xl font-black text-on-surface font-headline mb-2">Insufficient Privileges</h2>
        <p className="text-slate-500 font-medium max-w-sm mx-auto">Access to system-wide audit logs is restricted to organization supervisors and admins.</p>
      </div>
    );
  }

  const auditLogs = [
    { id: 1, action: "Entity Created", description: "Company 'Ginger Digital' created under Org 'GMG'", user: "Samantha Admin", time: "2 hours ago", icon: Building, color: "text-primary" },
    { id: 2, action: "Role Updated", description: "User 'Laura Manager' promoted to Manager", user: "Samantha Admin", time: "5 hours ago", icon: UserCheck, color: "text-green-600" },
    { id: 3, action: "Policy Change", description: "EOD submission window changed to 04:00 PM", user: "Samantha Admin", time: "1 day ago", icon: Key, color: "text-amber-600" },
    { id: 4, action: "Access Granted", description: "Supervisor access granted to Marcus", user: "System", time: "2 days ago", icon: ShieldCheck, color: "text-primary" },
  ];

  return (
    <div className="max-w-6xl space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold text-on-surface tracking-tight font-headline">System Audit Log</h1>
        <p className="text-on-surface-variant text-sm font-medium">Review all administrative and structural changes performed across the organization.</p>
      </div>

      <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 flex items-center gap-4">
        <Info className="w-6 h-6 text-primary shrink-0" />
        <p className="text-xs text-slate-600 font-medium leading-relaxed">
          Audit logs are retained indefinitely as per compliance standards. You are currently viewing logs for <strong>Ginger Media Group</strong>.
        </p>
      </div>

      <div className="space-y-4">
        {auditLogs.map((log) => (
          <div key={log.id} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex items-center justify-between group transition-all hover:border-primary/20">
            <div className="flex items-center gap-5">
              <div className={cn("w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0", log.color)}>
                <log.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-sm font-black text-on-surface">{log.action}</h3>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase tabular-nums">{log.time}</span>
                </div>
                <p className="text-xs text-slate-500 font-medium">{log.description}</p>
              </div>
            </div>
            <div className="text-right hidden md:block">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Actor</p>
              <div className="flex items-center gap-2 justify-end">
                <span className="text-sm font-bold text-on-surface">{log.user}</span>
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                  {log.user.charAt(0)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6 text-center">
        <button className="text-sm font-bold text-primary flex items-center gap-2 mx-auto hover:underline decoration-2 underline-offset-4">
          <History className="w-4 h-4" /> Load meaningful history
        </button>
      </div>
    </div>
  );
}
