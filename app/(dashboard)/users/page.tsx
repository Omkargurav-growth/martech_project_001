"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import { useMockDataStore } from "@/stores/mockDataStore";
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  UserPlus, 
  Mail,
  ShieldCheck,
  Building2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { redirect } from "next/navigation";
import { useState } from "react";

export default function UsersPage() {
  const { user, loading } = useAuth();
  const { profiles, companies, departments } = useMockDataStore();
  const [searchQuery, setSearchQuery] = useState("");

  if (!loading && !user) redirect("/login");
  
  const role = user?.role?.toUpperCase();
  const isAdmin = role === "SUPER ADMIN";

  if (!loading && !isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-surface-container-lowest rounded-3xl border border-outline-variant/10 shadow-sm text-center px-6">
        <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
          <Users className="w-8 h-8 text-orange-500" />
        </div>
        <h2 className="text-2xl font-black text-on-surface font-headline mb-2">Admin Access Required</h2>
        <p className="text-slate-500 font-medium max-w-sm mx-auto">Only Super Admins can manage the global team directory.</p>
      </div>
    );
  }

  const allUsers = Object.values(profiles);
  const filteredUsers = allUsers.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-on-surface tracking-tight font-headline">Team Directory</h1>
          <p className="text-on-surface-variant text-sm font-medium">Manage all users, roles, and organizational assignments.</p>
        </div>
        <button className="px-5 py-3 bg-primary text-white font-bold rounded-xl text-sm flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-all">
          <UserPlus className="w-4 h-4" /> Invite Member
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/10 rounded-2xl focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none text-sm"
          />
        </div>
        <button className="px-4 py-3 bg-surface-container-lowest border border-outline-variant/10 rounded-2xl flex items-center gap-2 text-sm font-bold text-slate-600 hover:bg-white transition-all">
          <Filter className="w-4 h-4" /> Filters
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant/10">
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Member</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Role</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Assignment</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/10">
            {filteredUsers.map(u => {
              const company = companies.find(c => c.id === u.companyId);
              const dept = departments.find(d => d.id === u.departmentId);
              
              return (
                <tr key={u.id} className="hover:bg-surface-container-low/30 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">{u.name}</p>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Mail className="w-3 h-3" />
                          <span className="text-[11px] font-medium">{u.email}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className={cn(
                        "w-4 h-4",
                        u.role === "Super Admin" ? "text-primary" : "text-slate-400"
                      )} />
                      <span className="text-xs font-bold text-on-surface">{u.role}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    {company ? (
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <Building2 className="w-3 h-3 text-slate-400" />
                          <span className="text-xs font-bold text-slate-600">{company.name}</span>
                        </div>
                        <p className="text-[10px] font-medium text-primary ml-4.5">{dept?.name || "Global"}</p>
                      </div>
                    ) : (
                      <span className="text-[10px] font-black uppercase text-slate-300">Unassigned</span>
                    )}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                       <span className="text-xs font-bold text-slate-600">Active</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-slate-400" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
