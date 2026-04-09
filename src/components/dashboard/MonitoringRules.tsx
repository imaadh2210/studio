
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sliders, Plus, ToggleLeft, ToggleRight, Trash2, Edit, ShieldCheck, Database } from 'lucide-react';
import { MOCK_RULES } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function MonitoringRules() {
  return (
    <Card className="border-border/50 bg-card/20 backdrop-blur-xl flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-6 shrink-0">
        <div>
          <CardTitle className="text-md font-black flex items-center gap-2 text-white uppercase tracking-wider">
            <Sliders className="h-5 w-5 text-primary" />
            Detection Matrix
          </CardTitle>
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-[0.2em] mt-1">5 Core Modules Engaged</p>
        </div>
        <Button size="sm" className="bg-primary hover:bg-primary/90 h-8 gap-2 font-black text-[10px] uppercase px-4 shadow-[0_0_15px_rgba(15,120,255,0.2)]">
          <Plus className="h-3.5 w-3.5" /> ADD RULE
        </Button>
      </CardHeader>
      <CardContent className="space-y-4 px-6 overflow-auto">
        <div className="space-y-3">
          {MOCK_RULES.map((rule) => (
            <div 
              key={rule.id} 
              className={cn(
                "p-4 rounded-xl border transition-all flex items-center justify-between group",
                rule.enabled 
                  ? "bg-background/30 border-border/40 hover:border-primary/40" 
                  : "bg-muted/5 border-muted/20 opacity-40"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "h-10 w-10 rounded-xl flex items-center justify-center border font-black text-[9px]",
                  rule.enabled ? "bg-primary/10 border-primary/20 text-primary" : "bg-muted/10 border-muted/20 text-muted-foreground"
                )}>
                  {rule.type === 'KEYWORD' ? 'KW' : rule.type === 'ACTIVITY' ? 'ACT' : 'NET'}
                </div>
                <div>
                  <h4 className="text-xs font-black text-white/90 flex items-center gap-2 uppercase tracking-tight">
                    {rule.name}
                    {rule.enabled && (
                      <div className="flex items-center gap-1">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[8px] text-green-500 tracking-widest font-black">ACTIVE</span>
                      </div>
                    )}
                  </h4>
                  <p className="text-[10px] text-muted-foreground font-medium truncate max-w-[200px] mt-0.5">
                    {rule.type}: <span className="text-primary font-bold italic">{rule.value}</span>
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </Button>
                <button className="ml-2 hover:scale-110 transition-transform">
                  {rule.enabled ? (
                    <ToggleRight className="h-7 w-7 text-primary" />
                  ) : (
                    <ToggleLeft className="h-7 w-7 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-5 rounded-2xl bg-destructive/5 border border-destructive/20 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <ShieldCheck className="h-16 w-16 text-destructive" />
           </div>
           <p className="text-[9px] uppercase font-black text-destructive mb-3 tracking-[0.3em] flex items-center gap-2">
              <ShieldCheck className="h-3 w-3" /> SECURITY OVERRIDES
           </p>
           <div className="space-y-3">
             <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-white/70">Auto-Isolation Score</span>
                <span className="text-xs font-black text-destructive bg-destructive/10 px-2 py-0.5 rounded border border-destructive/20">90+</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-white/70">Session Sensitivity</span>
                <span className="text-xs font-black text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20 uppercase">Critical</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-white/70">DB Sync Frequency</span>
                <span className="text-xs font-black text-white/80">60s</span>
             </div>
           </div>
        </div>
      </CardContent>
    </Card>
  );
}
