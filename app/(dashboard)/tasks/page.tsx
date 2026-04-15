"use client";

import { useMockDataStore, Task, LogCategory, TaskStatus } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Clock, 
  CheckCircle2, 
  Circle, 
  AlertCircle,
  Calendar,
  User as UserIcon,
  Trash2,
  Edit2
} from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

const CATEGORIES: LogCategory[] = ["Design", "Development", "Meeting", "Planning", "Review", "Other"];
const STATUSES: TaskStatus[] = ["Todo", "In Progress", "In Review", "Completed"];

export default function TasksPage() {
  const { tasks, addTask, updateTask, deleteTask, profiles } = useMockDataStore();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "All">("All");
  const [isAdding, setIsAdding] = useState(false);
  
  // New Task Form State
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<LogCategory>("Development");
  const [newAssignedTo, setNewAssignedTo] = useState<string>(user?.id || "mock_user_1");

  const isAdminOrManager = user?.role === "Super Admin" || user?.role === "Manager" || user?.role === "Supervisor";

  const profileList = Object.values(profiles);

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                            t.description.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || t.status === statusFilter;
      
      // Hierarchy-based visibility
      let matchesUser = false;
      if (user?.role === "Super Admin") {
        matchesUser = t.category === "Other" || t.assignedTo === user.id; // SILO: Only Admin/Special tasks
      } else if (user?.role === "Supervisor") {
        matchesUser = true; // ALL visibility for top level
      } else if (user?.role === "Manager") {
        // Manager sees: Own tasks + Tasks for Ethan/Chloe (Dept Marketing reports)
        const isReport = t.assignedTo === "mock_user_4" || t.assignedTo === "mock_user_5";
        matchesUser = t.assignedTo === user.id || isReport;
      } else {
        // Employee/Intern sees: Only own tasks
        matchesUser = t.assignedTo === user?.id;
      }
      
      return matchesSearch && matchesStatus && matchesUser;
    });
  }, [tasks, search, statusFilter, user]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newTitle.trim()) return;
    
    addTask({
      title: newTitle,
      description: `Task assigned by ${user.name} (${user.role}).`,
      status: "Todo",
      category: newCategory,
      assignedTo: newAssignedTo,
      assignedBy: user.id,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });
    
    setNewTitle("");
    setNewAssignedTo(user.id);
    setIsAdding(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-on-surface tracking-tight font-headline">Task Management</h1>
          <p className="text-on-surface-variant text-sm font-medium">Coordinate and track your daily productivity milestones.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="primary-gradient px-6 py-3 text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all"
        >
          <Plus className="w-5 h-5" /> Create New Task
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 group w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-surface-container-low border-2 border-transparent rounded-xl py-2.5 pl-11 pr-4 text-sm font-medium focus:bg-white focus:border-primary/30 outline-none transition-all"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          {["All", ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s as any)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all",
                statusFilter === s ? "bg-primary text-white shadow-md" : "bg-surface-container-low text-slate-500 hover:bg-slate-200"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Task Creation Overlay */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 animate-in zoom-in-95 duration-200">
            <h2 className="text-xl font-black text-on-surface font-headline mb-6">Create New Task</h2>
            <form onSubmit={handleAddTask} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Task Title</label>
                <input 
                  autoFocus
                  required
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Q4 Website Refresh"
                  className="w-full bg-surface-container-low border-2 border-transparent rounded-xl py-3 px-4 text-sm font-medium focus:bg-white focus:border-primary/30 outline-none transition-all"
                />
              </div>
              
              {isAdminOrManager && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assign To</label>
                  <select 
                    value={newAssignedTo}
                    onChange={(e) => setNewAssignedTo(e.target.value)}
                    className="w-full bg-surface-container-low border-2 border-transparent rounded-xl py-3 px-4 text-sm font-medium focus:bg-white focus:border-primary/30 outline-none transition-all"
                  >
                    {profileList.filter(p => {
                      // Assignment Restrictions
                      if (user?.role === "Super Admin") return p.role === "Super Admin"; // Admin silo
                      if (user?.role === "Supervisor") return p.role !== "Super Admin"; // Supervisor assigns to all below
                      if (user?.role === "Manager") return p.role === "Employee" || p.role === "Intern" || p.id === user.id;
                      return false;
                    }).map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.role})</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex gap-3 pt-6">
                <button 
                  type="button" 
                  onClick={() => setIsAdding(false)}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 px-4 primary-gradient text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:brightness-110 transition-all text-sm"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.map((task) => (
          <div key={task.id} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-all flex flex-col group">
            <div className="flex justify-between items-start mb-4">
              <span className={cn(
                "px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider",
                task.status === "Completed" ? "bg-green-50 text-green-600" :
                task.status === "In Progress" ? "bg-primary/5 text-primary" :
                task.status === "In Review" ? "bg-orange-50 text-orange-600" : "bg-slate-50 text-slate-500"
              )}>
                {task.status}
              </span>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 hover:bg-primary/5 rounded-lg text-slate-400 hover:text-primary transition-colors"><Edit2 className="w-4 h-4" /></button>
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="p-1.5 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500 transition-colors"
                ><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-on-surface mb-2 leading-tight">{task.title}</h3>
            <p className="text-xs text-on-surface-variant line-clamp-2 mb-6 flex-1">{task.description}</p>
            
            <div className="flex flex-col gap-4 pt-4 border-t border-outline-variant/10 mt-auto">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {task.dueDate}
                </div>
                <div className="flex items-center gap-1.5">
                  <UserIcon className="w-3.5 h-3.5" /> 
                  <span className="text-on-surface">
                    {task.assignedTo === user?.id ? "Me" : (profiles[task.assignedTo]?.name || "Unassigned")}
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2">
                {task.status !== "Completed" ? (
                  <button 
                    onClick={() => updateTask(task.id, { status: "Completed" })}
                    className="flex-1 py-2 bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-green-100 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Mark Complete
                  </button>
                ) : (
                  <button 
                    onClick={() => updateTask(task.id, { status: "In Progress" })}
                    className="flex-1 py-2 bg-surface-container-low text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                  >
                    <Clock className="w-3.5 h-3.5" /> Resume Work
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredTasks.length === 0 && (
          <div className="col-span-full py-20 bg-surface-container-lowest rounded-3xl border border-dashed border-outline-variant/30 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <AlertCircle className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-xl font-black text-on-surface font-headline mb-2">No tasks found</h3>
            <p className="text-slate-500 font-medium max-w-xs mx-auto">Try adjusting your filters or create a new task to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
