"use client";

import { 
  Search, 
  BookOpen, 
  MessageSquare, 
  Zap, 
  PlayCircle, 
  ChevronRight,
  LifeBuoy,
  HelpCircle,
  FileText,
  Mail
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function HelpPage() {
  return (
    <div className="max-w-6xl space-y-12 animate-in fade-in duration-500">
      {/* Search Hero */}
      <div className="bg-gradient-to-br from-primary to-primary-variant text-white p-12 rounded-[40px] shadow-2xl shadow-primary/20 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -ml-20 -mt-20"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl -mr-10 -mb-10"></div>
        </div>
        
        <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
          <HelpCircle className="w-16 h-16 mx-auto opacity-80" />
          <h1 className="text-4xl font-headline font-black tracking-tight">How can we help you today?</h1>
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search documentation, guides, and tutorials..." 
              className="w-full bg-white text-on-surface rounded-2xl py-5 pl-16 pr-6 text-lg font-medium shadow-xl outline-none focus:ring-4 focus:ring-white/20 transition-all placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Resource Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <HelpCard 
          icon={<BookOpen className="w-8 h-8" />} 
          title="Knowledge Base" 
          count="124 Articles"
          description="Detailed guides on every feature from timers to team approvals."
        />
        <HelpCard 
          icon={<PlayCircle className="w-8 h-8" />} 
          title="Video Tutorials" 
          count="18 Videos"
          description="Short, walk-through videos to get you up and running in minutes."
        />
        <HelpCard 
          icon={<Zap className="w-8 h-8" />} 
          title="Quick Tips" 
          count="50+ Tips"
          description="Pro-user shortcuts and hacks to boost your daily productivity."
        />
      </div>

      {/* FAQs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8">
          <h3 className="text-2xl font-black text-on-surface font-headline flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary" /> Popular Topics
          </h3>
          <div className="space-y-4">
            <FaqItem question="How do I reset my mock session?" answer="To reset your data, clear your browser's local storage for this site. The app will re-initialize with default dummy data on your next visit." />
            <FaqItem question="Can I edit a submitted EOD report?" answer="Once a report is submitted, it enters the approval workflow. If it's rejected by your manager, you'll be able to edit and re-submit it." />
            <FaqItem question="How does the timer handle idle time?" answer="The task timer continues to run as long as the pulse is active. We recommend stopping the timer for long breaks to ensure accurate reporting." />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm text-center">
            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
              <MessageSquare className="w-8 h-8" />
            </div>
            <h4 className="font-black text-on-surface mb-2">Can't find an answer?</h4>
            <p className="text-xs text-slate-500 font-medium mb-6">Our support team is available 24/7 to help you with any technical issues.</p>
            <button className="w-full py-3.5 primary-gradient text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all">
              <Mail className="w-4 h-4" /> Message Support
            </button>
          </div>

          <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-4">
              <LifeBuoy className="w-5 h-5 text-primary" />
              <p className="text-xs font-black uppercase tracking-widest text-on-surface">System Status</p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">All Systems Operational</span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HelpCard({ icon, title, count, description }: any) {
  return (
    <div className="bg-surface-container-lowest p-8 rounded-[32px] border border-outline-variant/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer">
      <div className="w-14 h-14 bg-surface-container-low rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
        {icon}
      </div>
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-black text-on-surface font-headline">{title}</h3>
        <span className="text-[10px] font-black text-primary uppercase tracking-widest">{count}</span>
      </div>
      <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6">{description}</p>
      <div className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-wider">
        Read More <ChevronRight className="w-4 h-4" />
      </div>
    </div>
  );
}

function FaqItem({ question, answer }: any) {
  return (
    <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm cursor-pointer hover:border-primary/30 transition-all group">
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-on-surface text-sm">{question}</h4>
        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-all" />
      </div>
      <p className="text-xs text-slate-500 font-medium mt-3 leading-relaxed hidden group-hover:block animate-in slide-in-from-top-2 duration-300">
        {answer}
      </p>
    </div>
  );
}
