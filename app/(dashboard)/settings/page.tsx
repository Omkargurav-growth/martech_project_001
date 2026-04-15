"use client";

import { useMockDataStore } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { 
  User, 
  Mail, 
  Lock, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Camera,
  Save,
  CheckCircle2
} from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { user } = useAuth();
  const { profiles, updateProfile } = useMockDataStore();
  const [success, setSuccess] = useState(false);
  
  const profile = user ? profiles[user.id] : null;
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setEmail(profile.email);
    }
  }, [profile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    updateProfile(user.id, { name, email });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-10 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-on-surface tracking-tight font-headline">Account Settings</h1>
        <p className="text-on-surface-variant text-sm font-medium">Manage your profile, preferences, and workspace experience.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-4 bg-surface-container-low p-2 rounded-2xl border border-outline-variant/10 space-y-1">
          <SettingsTab icon={<User className="w-4 h-4" />} label="Personal Info" active />
          <SettingsTab icon={<Bell className="w-4 h-4" />} label="Notifications" />
          <SettingsTab icon={<Lock className="w-4 h-4" />} label="Security" />
          <SettingsTab icon={<Palette className="w-4 h-4" />} label="Appearance" />
          <SettingsTab icon={<Globe className="w-4 h-4" />} label="Language & Region" />
        </div>

        {/* Form Area */}
        <div className="lg:col-span-8 space-y-8">
          <form onSubmit={handleSave} className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm space-y-8">
            <div className="flex items-center gap-6 pb-8 border-b border-outline-variant/10">
              <div className="relative group">
                <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center text-primary font-black text-3xl overflow-hidden">
                  {name.charAt(0).toUpperCase()}
                </div>
                <button type="button" className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-lg border border-outline-variant/10 text-primary hover:scale-110 transition-transform">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div>
                <h3 className="text-xl font-black text-on-surface font-headline">{name}</h3>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{profile?.role}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  <User className="w-3 h-3" /> Full Name
                </label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-surface-container-low border-2 border-transparent rounded-xl py-3 px-4 text-sm font-medium focus:bg-white focus:border-primary/30 outline-none transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  <Mail className="w-3 h-3" /> Email Address
                </label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-low border-2 border-transparent rounded-xl py-3 px-4 text-sm font-medium focus:bg-white focus:border-primary/30 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <Shield className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-on-surface">Two-Factor Authentication</p>
                    <p className="text-[10px] text-slate-500 font-medium">Add an extra layer of security to your account.</p>
                  </div>
                </div>
                <div className="w-10 h-6 bg-slate-200 rounded-full relative cursor-pointer p-1">
                  <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              {success && (
                <p className="text-green-600 text-sm font-bold flex items-center gap-2 animate-in slide-in-from-left-2">
                  <CheckCircle2 className="w-4 h-4" /> Profile updated successfully!
                </p>
              )}
              <button 
                type="submit"
                className="ml-auto primary-gradient px-8 py-3.5 text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </form>

          {/* Delete Danger Zone */}
          <div className="bg-red-50/50 p-8 rounded-3xl border border-red-100 space-y-4">
            <h4 className="text-sm font-black text-red-600 uppercase tracking-widest">Danger Zone</h4>
            <p className="text-xs text-red-700/70 font-medium">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="px-6 py-2.5 bg-white border border-red-200 text-red-600 rounded-xl text-xs font-bold hover:bg-red-600 hover:text-white transition-all">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsTab({ icon, label, active }: any) {
  return (
    <button className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
      active ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:bg-white/50 hover:text-on-surface"
    )}>
      {icon}
      {label}
    </button>
  );
}
