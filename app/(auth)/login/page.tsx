import React from "react";
import { Activity } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen">
      {/* Left Side: Brand Anchor (40%) */}
      <section className="hidden lg:flex lg:w-[40%] primary-gradient relative flex-col justify-between p-16 text-white overflow-hidden">
        <div className="absolute inset-0 subtle-grid opacity-30"></div>
        {/* Branding */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg">
              <Activity className="text-primary w-6 h-6" />
            </div>
            <span className="text-2xl font-headline font-extrabold tracking-tight">DailyPulse</span>
          </div>
        </div>
        
        {/* Value Prop Content */}
        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold leading-tight mb-6">
            Sync your team's rhythm with real-time productivity insights.
          </h1>
          <p className="text-on-primary-container text-lg opacity-90 font-light leading-relaxed">
            Designed for high-performance workforces who value clarity, precision, and architectural elegance in their daily operations.
          </p>
        </div>

        {/* Footer Decorative */}
        <div className="relative z-10 flex items-center gap-4 text-sm font-medium opacity-60">
          <span>Enterprise Grade</span>
          <span className="w-1 h-1 rounded-full bg-white"></span>
          <span>Secure Cloud Architecture</span>
        </div>

        {/* Abstract Background Visual */}
        <div className="absolute bottom-0 right-0 w-full h-1/2 opacity-20 pointer-events-none overflow-hidden">
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-white blur-[120px]"></div>
        </div>
      </section>

      {/* Right Side: Interaction Canvas (60%) shadow-2xl for depth in light mode */}
      <section className="w-full lg:w-[60%] flex flex-col items-center justify-center p-8 md:p-16 bg-white relative">
        {/* Mobile Branding Only */}
        <div className="lg:hidden absolute top-12 left-12 flex items-center gap-2">
          <Activity className="text-primary w-8 h-8" />
          <span className="text-xl font-headline font-extrabold text-on-surface">DailyPulse</span>
        </div>

        {/* Form Component ( agreed Hook Form + Zod + Inline Errors ) */}
        <LoginForm />

        {/* Bottom Legal/Footer */}
        <footer className="absolute bottom-8 text-center lg:text-left p-4">
          <p className="text-xs text-outline font-medium uppercase tracking-widest opacity-60">
            © 2024 DailyPulse Workforce Management. All rights reserved.
          </p>
        </footer>
      </section>

      {/* Visual Embellishment for background (Light mix-blend) */}
      <div className="fixed top-0 right-0 w-[40%] h-full pointer-events-none opacity-[0.02] lg:block hidden">
        <img 
          className="object-cover w-full h-full mix-blend-multiply" 
          alt="abstract geometric structure" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuzgzkYCHzzocM_G6JvBaELPps9gANEDIAoqHiVP6tJLZfVUOwGyeCCCznihwpbtAkL3KoGsnqeqku8fvThDN-gFRPMm4q2CZ_8J1SL-cUg4AgWOTLdttnCU5VGkOSE8Xbic7b12u7H2-W9xvkwKkVx-PLoTruNdqhO44v32bBHIftoDKAFptBLJRv3wCrj-h1CO4Ny9AAE6on4GWTnFVBA20mVkCCfQngr1v7YgoUQ-CVwzb8d-53-hoQmspOPaKzS8Rq42vqgGiB"
        />
      </div>
    </main>
  );
}
