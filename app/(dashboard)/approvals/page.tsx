"use client";

import { useMockDataStore, EodReport, ReportStatus } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { 
  CheckCircle2, 
  XCircle, 
  FileText, 
  Filter, 
  Search, 
  ChevronRight,
  Clock,
  AlertTriangle,
  Mail,
  MoreVertical
} from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { redirect } from "next/navigation";

export default function ApprovalsPage() {
  const { reports, updateReportStatus } = useMockDataStore();
  const { user, loading } = useAuth();
  const [filter, setFilter] = useState<ReportStatus | "All">("Submitted");
  const [search, setSearch] = useState("");

  if (!loading && !user) {
    redirect("/login");
  }

  // Role check
  const hasAccess = user?.role === "Manager" || user?.role === "Supervisor" || user?.role === "Super Admin";

  const filteredReports = useMemo(() => {
    return reports.filter(r => {
      const matchesFilter = filter === "All" || r.status === filter;
      const matchesSearch = r.userId.toLowerCase().includes(search.toLowerCase()) || 
                            r.notes.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [reports, filter, search]);

  if (loading) return <div className="p-8 text-center text-slate-500 font-medium">Loading session...</div>;

  if (!hasAccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-surface-container-lowest rounded-3xl border border-outline-variant/10 shadow-sm text-center px-6">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-2xl font-black text-on-surface font-headline mb-2">Access Restricted</h2>
        <p className="text-slate-500 font-medium max-w-sm mx-auto">This page is reserved for Supervisors and Management. Please contact your administrator if you believe this is an error.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-on-surface tracking-tight font-headline">Submission Approvals</h1>
        <p className="text-on-surface-variant text-sm font-medium">Review and validate team EOD reports to ensure operational alignment.</p>
      </div>

      {/* Filters */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 group w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search by user or notes..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-surface-container-low border-2 border-transparent rounded-xl py-2.5 pl-11 pr-4 text-sm font-medium focus:bg-white focus:border-primary/30 outline-none transition-all"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          {["All", "Submitted", "Approved", "Rejected"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s as any)}
              className={cn(
                "px-5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all",
                filter === s ? "bg-primary text-white shadow-md" : "bg-surface-container-low text-slate-500 hover:bg-slate-200"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden">
        <div className="divide-y divide-outline-variant/10">
          {filteredReports.map((report) => (
            <div key={report.id} className="p-6 hover:bg-surface-container-low/30 transition-colors group flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-black text-lg">
                  {report.userId.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-extrabold text-on-surface">{report.userId.includes('mock_user') ? "Team Member " + report.userId.slice(-1) : report.userId}</p>
                    <span className={cn(
                      "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border",
                      report.status === "Approved" ? "bg-green-50 text-green-600 border-green-200" :
                      report.status === "Rejected" ? "bg-red-50 text-red-600 border-red-200" :
                      "bg-primary/5 text-primary border-primary/20"
                    )}>
                      {report.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> {report.totalHours.toFixed(1)}h Logged</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Submitted {report.submittedAt ? new Date(report.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Recently"}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant mt-3 italic line-clamp-1">"{report.notes || "No additional notes provided."}"</p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end md:self-auto">
                {report.status === "Submitted" && (
                  <>
                    <button 
                      onClick={() => updateReportStatus(report.id, "Rejected", "Please add more detailed task descriptions.")}
                      className="px-4 py-2 bg-red-50 text-red-600 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-red-100 transition-all flex items-center gap-2"
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                    <button 
                      onClick={() => updateReportStatus(report.id, "Approved")}
                      className="px-4 py-2 bg-green-50 text-green-600 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-green-100 transition-all flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Approve
                    </button>
                  </>
                )}
                {report.status !== "Submitted" && (
                  <button className="p-2 text-slate-300 hover:text-primary transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                )}
                <button className="w-10 h-10 rounded-full hover:bg-surface-container-low transition-all flex items-center justify-center text-slate-400 group-hover:translate-x-1">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}

          {filteredReports.length === 0 && (
            <div className="py-20 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-8 h-8 text-slate-200" />
              </div>
              <h3 className="text-lg font-black text-on-surface font-headline mb-1">No pending reports</h3>
              <p className="text-slate-400 text-sm font-medium">You're all caught up! High five for efficiency.</p>
            </div>
          )}
        </div>
      </div>

      {/* Role Stats Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-primary to-primary/80 p-8 rounded-3xl text-white shadow-xl shadow-primary/20 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-2">Total Managed</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-headline font-black">18</h3>
            <span className="text-xs font-bold opacity-70">Employees</span>
          </div>
          <Mail className="absolute top-8 right-8 w-12 h-12 opacity-10" />
        </div>
        
        <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-600">
            <CheckCircle2 className="w-8 h-8 font-black" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Completion Rate</p>
            <h3 className="text-2xl font-black text-on-surface font-headline">94.2%</h3>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
            <Clock className="w-8 h-8 font-black" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Avg. Response</p>
            <h3 className="text-2xl font-black text-on-surface font-headline">45m</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
