"use client";

import { useMockDataStore } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Clock, 
  FileText, 
  Download,
  Calendar,
  Filter,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ReportsPage() {
  const { logs, tasks, reports, profiles } = useMockDataStore();
  const { user } = useAuth();

  const totalLoggedMinutes = logs.reduce((sum, l) => sum + l.durationMinutes, 0);
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === "Completed").length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const activeUsersCount = Object.keys(profiles).length;
  const eodCompliance = activeUsersCount > 0 ? Math.min(100, Math.round((reports.length / activeUsersCount) * 100)) : 0;

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-on-surface tracking-tight font-headline">Enterprise Analytics</h1>
          <p className="text-on-surface-variant text-sm font-medium">Holistic insights into workforce rhythm and productivity trends.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-surface-container-low border border-outline-variant/20 rounded-xl text-xs font-bold text-on-surface-variant hover:bg-surface-container-high transition-all flex items-center gap-2">
            <Calendar className="w-4 h-4" /> This Month
          </button>
          <button className="px-6 py-2.5 primary-gradient text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all">
            <Download className="w-4 h-4" /> Export Data
          </button>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          label="Total Productive Hours" 
          value={(totalLoggedMinutes / 60).toFixed(0)} 
          trend="+15.4%" 
          isPositive={true}
          icon={<Clock className="w-5 h-5 text-primary" />}
        />
        <StatsCard 
          label="Task Completion Rate" 
          value={`${completionRate}%`} 
          trend="-2.1%" 
          isPositive={false}
          icon={<BarChart3 className="w-5 h-5 text-secondary" />}
        />
        <StatsCard 
          label="Active Users" 
          value={activeUsersCount.toString()} 
          trend="+12%" 
          isPositive={true}
          icon={<Users className="w-5 h-5 text-tertiary" />}
        />
        <StatsCard 
          label="EOD Compliance" 
          value={`${eodCompliance}%`} 
          trend="+0.5%" 
          isPositive={true}
          icon={<FileText className="w-5 h-5 text-green-600" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Productivity Trends Chart Mock */}
        <div className="lg:col-span-8 bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm space-y-8">
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                 <TrendingUp className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="text-lg font-black text-on-surface font-headline">Efficiency Curve</h3>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aggregate hours by day</p>
               </div>
             </div>
             <Filter className="w-4 h-4 text-slate-300 cursor-pointer hover:text-primary transition-colors" />
          </div>

          <div className="h-64 flex items-end justify-between gap-4 pt-4 border-b border-outline-variant/10 pb-2">
            {[65, 45, 80, 55, 90, 70, 40].map((h, i) => (
              <div key={i} className="flex-1 group relative">
                <div 
                  className="w-full bg-primary/20 rounded-t-lg transition-all duration-700 ease-out group-hover:bg-primary" 
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-on-surface text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {Math.round(h * 0.8)}h
                  </div>
                </div>
                <div className="mt-4 text-[10px] font-bold text-slate-400 text-center uppercase tracking-tighter">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Distribution Mock */}
        <div className="lg:col-span-4 bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm space-y-8">
          <h3 className="text-lg font-black text-on-surface font-headline">Rhythm Balance</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-6">Time distribution by category</p>
          
          <div className="space-y-6">
            <DistributionRow label="Development" value={45} color="bg-secondary" />
            <DistributionRow label="Core Design" value={25} color="bg-primary" />
            <DistributionRow label="Alignment (Meetings)" value={15} color="bg-orange-400" />
            <DistributionRow label="Planning" value={10} color="bg-green-500" />
            <DistributionRow label="Other" value={5} color="bg-slate-400" />
          </div>

          <div className="pt-6 mt-6 border-t border-outline-variant/10 text-center">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Optimal Focus achieved</p>
             <div className="text-2xl font-black text-primary font-headline">72%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsCard({ label, value, trend, isPositive, icon }: any) {
  return (
    <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-surface-container-low rounded-2xl text-primary">{icon}</div>
        <div className={cn(
          "flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-full",
          isPositive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
        )}>
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trend}
        </div>
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <h3 className="text-3xl font-black text-on-surface font-headline">{value}</h3>
    </div>
  );
}

function DistributionRow({ label, value, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
        <span className="text-slate-500">{label}</span>
        <span className="text-on-surface">{value}%</span>
      </div>
      <div className="w-full h-2 bg-surface-container-low rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full transition-all duration-1000", color)} style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
}
