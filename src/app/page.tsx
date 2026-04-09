'use client';

import React from 'react';
import Image from 'next/image';
import { AlertFeed } from '@/components/dashboard/AlertFeed';
import { UserProfileSection } from '@/components/dashboard/UserProfileSection';
import { MonitoringRules } from '@/components/dashboard/MonitoringRules';
import { ResolutionLog } from '@/components/dashboard/ResolutionLog';
import { Shield, Zap, Bell, Search, Settings, HelpCircle, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Dashboard() {
  const analystAvatar = PlaceHolderImages.find(img => img.id === 'analyst-avatar');

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-body selection:bg-primary selection:text-white">
      {/* Navigation Header */}
      <header className="h-20 border-b border-border/40 bg-card/10 backdrop-blur-2xl sticky top-0 z-50 px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-primary-foreground rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-background p-2 rounded-xl border border-primary/40 flex items-center justify-center">
              <Shield className="text-primary h-7 w-7" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-black tracking-tighter text-white leading-none block">
              SENTINEL<span className="text-primary">SOCIAL</span>
            </span>
            <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em] block mt-1">Threat Intel Core v4.2.0</span>
          </div>
        </div>

        <div className="flex-1 max-w-xl mx-12 hidden lg:block">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search threat entities, nodes, or protocol signatures..." 
              className="w-full bg-background/40 border border-border/40 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-background/60 focus:border-primary/50 transition-all placeholder:text-muted-foreground/40 font-medium"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <button className="relative p-2.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl transition-all">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-destructive rounded-full border-2 border-background animate-pulse"></span>
            </button>
            <button className="p-2.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl transition-all">
              <Settings className="h-5 w-5" />
            </button>
          </div>
          
          <div className="h-10 w-[1px] bg-border/40 mx-2 hidden md:block"></div>
          
          <div className="flex items-center gap-4 pl-2 group cursor-pointer">
             <div className="text-right hidden sm:block">
               <p className="text-xs font-black text-white group-hover:text-primary transition-colors">SECURITY ANALYST</p>
               <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-0.5">ID: SA-4921-CORE</p>
             </div>
             <div className="relative h-12 w-12">
               <div className="absolute -inset-1 bg-primary rounded-full blur-sm opacity-20 group-hover:opacity-40 transition-opacity"></div>
               <div className="relative h-full w-full rounded-full bg-sidebar-accent border-2 border-primary/40 flex items-center justify-center overflow-hidden">
                 <Image 
                   src={analystAvatar?.imageUrl || ''} 
                   alt={analystAvatar?.description || 'Avatar'} 
                   width={48} 
                   height={48} 
                   className="h-full w-full object-cover"
                   data-ai-hint={analystAvatar?.imageHint || 'analyst person'}
                 />
               </div>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-1 p-8 space-y-8 max-w-[2000px] mx-auto w-full">
        {/* Metric Ribbons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
           {[
             { label: 'ACTIVE THREATS', value: '12', trend: '+3', icon: Bell, color: 'text-destructive', bg: 'bg-destructive/10', sub: 'In the last 6 hours' },
             { label: 'MONITORED NODES', value: '1,429', trend: '+124', icon: Activity, color: 'text-primary', bg: 'bg-primary/10', sub: 'Across 8 networks' },
             { label: 'AGGREGATE SCORE', value: '34.2', trend: '-2.1', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10', sub: 'System drift index' },
             { label: 'INTERVENTIONS', value: '894', trend: '+12', icon: Shield, color: 'text-green-500', bg: 'bg-green-500/10', sub: 'Threats mitigated' },
           ].map((stat, i) => (
             <div key={i} className="group bg-card/20 backdrop-blur-xl p-6 rounded-[2rem] border border-border/40 flex items-center justify-between hover:border-primary/50 hover:bg-card/30 transition-all duration-500 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                  <stat.icon className="h-20 w-20" />
               </div>
               <div className="relative z-10">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">{stat.label}</p>
                  <p className="text-4xl font-black mt-2 text-white group-hover:scale-105 transition-transform origin-left">{stat.value}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={cn("text-[10px] font-black uppercase tracking-widest", stat.trend.startsWith('+') ? 'text-destructive' : 'text-green-500')}>
                      {stat.trend} Δ
                    </span>
                    <span className="text-[10px] text-muted-foreground font-medium">{stat.sub}</span>
                  </div>
               </div>
               <div className={cn("relative z-10 p-4 rounded-2xl transition-all duration-500 group-hover:rotate-12", stat.bg, stat.color)}>
                  <stat.icon className="h-8 w-8" />
               </div>
             </div>
           ))}
        </div>

        {/* Dashboard Grid Workspace */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
          
          {/* Section: Intelligence Gathering */}
          <div className="xl:col-span-4 space-y-8 flex flex-col h-full">
             <div className="flex-1 min-h-[600px]">
               <AlertFeed />
             </div>
             <div className="h-[450px]">
               <MonitoringRules />
             </div>
          </div>

          {/* Section: Strategic Analysis */}
          <div className="xl:col-span-8 space-y-8 flex flex-col h-full">
             <UserProfileSection />
             <div className="flex-1">
               <ResolutionLog />
             </div>
          </div>

        </div>
      </main>

      {/* Operations Footer */}
      <footer className="h-14 border-t border-border/40 bg-card/10 backdrop-blur-2xl px-8 flex items-center justify-between">
        <div className="flex gap-8">
           <div className="flex items-center gap-2">
             <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
             <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">SYSTEM CORE: STABLE</span>
           </div>
           <div className="flex items-center gap-2 text-primary cursor-pointer hover:text-white transition-colors">
             <HelpCircle className="h-3.5 w-3.5" />
             <span className="text-[10px] font-black uppercase tracking-widest">PROTOCOL DOCUMENTATION</span>
           </div>
           <div className="flex items-center gap-2 text-primary cursor-pointer hover:text-white transition-colors">
             <Zap className="h-3.5 w-3.5" />
             <span className="text-[10px] font-black uppercase tracking-widest">RAPID SUPPORT</span>
           </div>
        </div>
        <div className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.5em]">
           SENTINEL SOCIAL OPS © 2024 • CLASSIFIED INTELLIGENCE
        </div>
      </footer>
    </div>
  );
}