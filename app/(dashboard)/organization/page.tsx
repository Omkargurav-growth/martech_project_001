"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import { useMockDataStore } from "@/stores/mockDataStore";
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  Layers, 
  Briefcase,
  ExternalLink,
  ChevronRight,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";
import { redirect } from "next/navigation";
import { useState } from "react";

export default function OrganizationPage() {
  const { user, loading } = useAuth();
  const { organizations, companies, departments, profiles } = useMockDataStore();
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

  if (!loading && !user) redirect("/login");
  
  const role = user?.role?.toUpperCase();
  const isAdmin = role === "SUPER ADMIN";
  const isSupervisor = role === "SUPERVISOR";

  // If not admin/supervisor, they shouldn't be here
  if (!loading && !isAdmin && !isSupervisor) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-surface-container-lowest rounded-3xl border border-outline-variant/10 shadow-sm text-center px-6">
        <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
          <ShieldCheck className="w-8 h-8 text-orange-500" />
        </div>
        <h2 className="text-2xl font-black text-on-surface font-headline mb-2">Access Restricted</h2>
        <p className="text-slate-500 font-medium max-w-sm mx-auto">Organization settings are only accessible to admins and supervisors.</p>
      </div>
    );
  }

  const currentOrg = organizations.find(o => isAdmin || o.id === user?.organizationId);
  const orgCompanies = companies.filter(c => isAdmin || c.orgId === user?.organizationId);
  const activeCompanyId = selectedCompanyId || orgCompanies[0]?.id;
  const filteredDepartments = departments.filter(d => d.companyId === activeCompanyId);

  return (
    <div className="max-w-6xl space-y-10 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-wider rounded">
              {currentOrg?.name || "Global"}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-on-surface tracking-tight font-headline">Hierarchy Explorer</h1>
          <p className="text-on-surface-variant text-sm font-medium">Manage companies, departments, and cross-functional teams.</p>
        </div>
        {isAdmin && (
          <button className="px-4 py-2 bg-primary text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-all">
            <Plus className="w-4 h-4" /> Add Entity
          </button>
        )}
      </div>

      {/* Selector/Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {orgCompanies.map(company => (
            <button
              key={company.id}
              onClick={() => setSelectedCompanyId(company.id)}
              className={cn(
                "px-6 py-4 rounded-2xl border transition-all flex flex-col items-start gap-1 min-w-[200px] text-left",
                activeCompanyId === company.id 
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" 
                  : "bg-surface-container-lowest text-on-surface border-outline-variant/10 hover:border-primary/30"
              )}
            >
              <Building2 className={cn("w-5 h-5 mb-1", activeCompanyId === company.id ? "text-white/70" : "text-primary")} />
              <span className="font-bold text-sm">{company.name}</span>
              <span className={cn("text-[10px]", activeCompanyId === company.id ? "text-white/60" : "text-slate-400")}>
                {departments.filter(d => d.companyId === company.id).length} Departments
              </span>
            </button>
          ))}
        </div>
        
        <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/10 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Members</span>
            </div>
            <p className="text-3xl font-black text-on-surface font-headline">
                {Object.values(profiles).filter(p => isAdmin || p.organizationId === user?.organizationId).length}
            </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black text-on-surface font-headline italic">
            Departments in {orgCompanies.find(c => c.id === activeCompanyId)?.name}
          </h3>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-400">{filteredDepartments.length} Active</span>
          </div>
        </div>
        
        <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-3xl overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Department</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Type</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Headcount</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {filteredDepartments.map(dept => {
                const headCount = Object.values(profiles).filter(p => p.departmentId === dept.id).length;
                return (
                  <DeptRow 
                    key={dept.id}
                    name={dept.name} 
                    type={dept.type} 
                    count={headCount} 
                    status="Active" 
                  />
                );
              })}
              {filteredDepartments.length === 0 && (
                <tr>
                    <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-medium italic">
                        No departments found in this company.
                    </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-primary/10">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h4 className="font-black text-on-surface">Organizational Audit Log</h4>
            <p className="text-xs text-slate-500 font-medium">Review architectural changes and entity migrations.</p>
          </div>
        </div>
        <button className="px-6 py-3 bg-white text-primary font-bold rounded-xl border-2 border-primary/20 hover:bg-primary hover:text-white transition-all flex items-center gap-2 text-sm shadow-sm">
          Access Logs <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function DeptRow({ name, type, count, status }: any) {
  return (
    <tr className="hover:bg-surface-container-low/30 transition-colors group cursor-pointer">
      <td className="px-8 py-5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
          <Briefcase className="w-4 h-4" />
        </div>
        <span className="font-bold text-on-surface text-sm">{name}</span>
      </td>
      <td className="px-8 py-5">
         <span className={cn(
             "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider",
             "bg-slate-100 text-slate-500"
         )}>
             {type}
         </span>
      </td>
      <td className="px-8 py-5 text-sm font-bold text-on-surface tabular-nums">{count} Members</td>
      <td className="px-8 py-5">
        <span className="px-2.5 py-1 bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-full">{status}</span>
      </td>
      <td className="px-8 py-5 text-right">
        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:translate-x-1 transition-transform inline-block" />
      </td>
    </tr>
  );
}
