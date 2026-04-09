'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MOCK_USERS, UserProfile } from '@/lib/mock-data';
import { Progress } from '@/components/ui/progress';
import { Users, Activity, ExternalLink, BrainCircuit, History, ShieldCheck, Zap, ShieldAlert, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { explainAnomaly, AIAnomalyExplanationOutput } from '@/ai/flows/ai-anomaly-explanation';
import { Skeleton } from '@/components/ui/skeleton';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Line, LineChart, XAxis, YAxis, CartesianGrid } from 'recharts';
import { cn } from '@/lib/utils';

export function UserProfileSection() {
  const [selectedUser, setSelectedUser] = useState<UserProfile>(MOCK_USERS[0]);
  const [explanation, setExplanation] = useState<AIAnomalyExplanationOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleExplain = async (user: UserProfile) => {
    setLoading(true);
    setExplanation(null);
    try {
      const result = await explainAnomaly({
        userName: user.name,
        typicalBehavior: user.typicalBehavior,
        anomalousBehavior: user.anomalousBehavior,
        anomalyScore: user.anomalyScore
      });
      setExplanation(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const chartConfig = {
    score: {
      label: "Anomaly Score",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* User List Sidebar */}
      <Card className="xl:col-span-3 border-border/50 bg-card/20 backdrop-blur-xl flex flex-col overflow-hidden">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm font-black flex items-center gap-2 text-white uppercase tracking-wider">
            <Users className="h-4 w-4 text-primary" />
            Node Directory
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 px-4">
          {MOCK_USERS.map((user) => (
            <div 
              key={user.id}
              onClick={() => {
                setSelectedUser(user);
                setExplanation(null);
              }}
              className={cn(
                "p-3 rounded-xl cursor-pointer transition-all border group relative overflow-hidden",
                selectedUser.id === user.id 
                  ? "bg-primary/10 border-primary/50 shadow-[0_0_20px_rgba(15,120,255,0.1)]" 
                  : "bg-background/20 border-border/30 hover:bg-background/40 hover:border-border/60"
              )}
            >
              <div className="flex items-center gap-3 relative z-10">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src={user.avatar} data-ai-hint={user.imageHint} />
                  <AvatarFallback className="font-bold">{user.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-white/90 truncate uppercase tracking-tight">{user.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                     <div className="flex-1 bg-background/50 h-1 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full transition-all duration-1000", user.anomalyScore > 70 ? "bg-destructive" : "bg-primary")}
                          style={{ width: `${user.anomalyScore}%` }}
                        />
                     </div>
                     <span className={cn("text-[9px] font-black", user.anomalyScore > 70 ? "text-destructive" : "text-primary")}>
                      {user.anomalyScore}%
                     </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Main Profile Analysis View */}
      <Card className="xl:col-span-9 border-border/50 bg-card/20 backdrop-blur-xl overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/30 pb-4">
          <div className="flex items-center gap-3">
             <div className="p-2 rounded-lg bg-primary/10">
               <Activity className="h-5 w-5 text-primary" />
             </div>
             <div>
               <CardTitle className="text-lg font-black text-white uppercase tracking-tight">BEHAVIORAL PROFILE</CardTitle>
               <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-[0.2em]">User ID: {selectedUser.id}</p>
             </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-8 text-[10px] font-black uppercase gap-2 border-primary/20 text-primary hover:bg-primary/10">
              AUDIT LOGS <ExternalLink className="h-3 w-3" />
            </Button>
            <Button size="sm" className="h-8 text-[10px] font-black uppercase bg-destructive hover:bg-destructive/90 gap-2">
              SUSPEND <Zap className="h-3 w-3" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: User Identity and Stats */}
            <div className="lg:col-span-4 p-6 border-r border-border/30 space-y-6">
               <div className="flex flex-col items-center text-center gap-4">
                  <div className="relative">
                    <Avatar className="h-28 w-28 ring-4 ring-primary/20 ring-offset-4 ring-offset-background/20">
                      <AvatarImage src={selectedUser.avatar} data-ai-hint={selectedUser.imageHint} />
                      <AvatarFallback className="text-3xl font-black">{selectedUser.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className={cn(
                      "absolute -bottom-1 -right-1 h-8 w-8 rounded-full border-4 border-background flex items-center justify-center",
                      selectedUser.anomalyScore < 20 ? "bg-green-500" : selectedUser.anomalyScore > 70 ? "bg-destructive" : "bg-yellow-500"
                    )}>
                      {selectedUser.anomalyScore < 20 ? <ShieldCheck className="h-4 w-4 text-white" /> : <ShieldAlert className="h-4 w-4 text-white" />}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white tracking-tight">{selectedUser.name}</h3>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1">Status: Active Monitor</p>
                  </div>
               </div>

               <div className="grid grid-cols-1 gap-3">
                  <div className="p-4 bg-background/30 rounded-xl border border-border/30">
                    <p className="text-[9px] uppercase font-black text-muted-foreground mb-1 tracking-widest">Anomaly Score</p>
                    <div className="flex items-end justify-between">
                       <p className={cn("text-3xl font-black", selectedUser.anomalyScore > 70 ? "text-destructive" : "text-primary")}>
                        {selectedUser.anomalyScore}
                       </p>
                       <span className="text-[10px] text-muted-foreground font-medium pb-1 uppercase">Threshold: 75</span>
                    </div>
                    <Progress value={selectedUser.anomalyScore} className={cn("mt-3 h-1.5", selectedUser.anomalyScore > 70 ? "bg-destructive/20 [&>div]:bg-destructive" : "")} />
                  </div>
                  
                  <div className="p-4 bg-background/30 rounded-xl border border-border/30">
                    <p className="text-[9px] uppercase font-black text-muted-foreground mb-1 tracking-widest">Engagement Rate</p>
                    <div className="flex items-end justify-between">
                       <p className="text-3xl font-black text-white">{selectedUser.engagement}%</p>
                       <span className="text-[10px] text-green-500 font-black pb-1 uppercase">+4.2% Trend</span>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-background/30 rounded-xl border border-border/30">
                    <p className="text-[9px] uppercase font-black text-muted-foreground mb-2 tracking-widest">Secure Networks</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedUser.monitoredNetworks.map(net => (
                        <span key={net} className="text-[8px] font-black text-primary bg-primary/10 border border-primary/20 px-2 py-1 rounded uppercase">
                          {net}
                        </span>
                      ))}
                    </div>
                  </div>
               </div>
            </div>

            {/* Right Column: Deep Analysis and Charts */}
            <div className="lg:col-span-8 p-6 space-y-8 bg-background/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                   <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                     <History className="h-4 w-4 text-primary" />
                     Historical Drift Analysis
                   </h4>
                </div>
                <div className="h-[180px] w-full bg-background/20 rounded-xl border border-border/30 p-4">
                  <ChartContainer config={chartConfig} className="h-full w-full">
                    <LineChart data={selectedUser.history}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" hide />
                      <YAxis domain={[0, 100]} hide />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="var(--color-score)" 
                        strokeWidth={3} 
                        dot={{ fill: "var(--color-score)", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, strokeWidth: 0 }}
                      />
                    </LineChart>
                  </ChartContainer>
                </div>
              </div>

              <div className="p-6 bg-primary/5 rounded-2xl border border-primary/20 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8 opacity-5">
                    <BrainCircuit className="h-32 w-32 text-primary" />
                 </div>
                 
                 <div className="relative z-10">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                      <div>
                        <h4 className="text-sm font-black text-primary flex items-center gap-2 uppercase tracking-tight">
                          <BrainCircuit className="h-5 w-5" />
                          AI SYNAPTIC ANALYSIS
                        </h4>
                        <p className="text-[10px] text-muted-foreground font-medium uppercase mt-0.5 tracking-wider">Cognitive behavioral breakdown of detected anomalies</p>
                      </div>
                      {!explanation && (
                        <Button 
                          size="sm" 
                          onClick={() => handleExplain(selectedUser)}
                          disabled={loading}
                          className="bg-primary hover:bg-primary/80 h-9 font-black uppercase text-[10px] px-6 shadow-[0_0_20px_rgba(15,120,255,0.3)] transition-all hover:scale-105"
                        >
                          {loading ? (
                            <> <RefreshCw className="h-3 w-3 mr-2 animate-spin" /> ANALYZING... </>
                          ) : 'TRIGGER AI CORE'}
                        </Button>
                      )}
                   </div>

                   {loading && (
                     <div className="space-y-4">
                       <div className="flex items-center gap-4">
                         <div className="h-2 flex-1 bg-primary/20 rounded-full overflow-hidden">
                           <div className="h-full bg-primary animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent w-full" />
                         </div>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                         <Skeleton className="h-20 w-full bg-primary/5 border border-primary/10" />
                         <Skeleton className="h-20 w-full bg-primary/5 border border-primary/10" />
                       </div>
                     </div>
                   )}

                   {explanation && (
                     <div className="animate-in fade-in zoom-in-95 duration-700">
                        <div className="bg-background/40 p-4 rounded-xl border border-primary/20 mb-6">
                          <p className="text-sm text-white/90 leading-relaxed font-medium italic">
                            "{explanation.explanation}"
                          </p>
                        </div>
                        
                        <div className="space-y-3">
                          <p className="text-[10px] uppercase font-black text-primary tracking-[0.4em] mb-4">CRITICAL DEVIATIONS DETECTED</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {explanation.keyDeviations.map((dev, i) => (
                              <div key={i} className="group/item flex items-start gap-3 p-3 bg-background/60 rounded-xl border border-border/30 hover:border-primary/50 transition-all">
                                <div className="mt-1 h-4 w-4 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                                   <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                </div>
                                <span className="text-[11px] font-bold text-white/80 leading-snug">{dev}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                     </div>
                   )}

                   {!explanation && !loading && (
                     <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-primary/10 rounded-2xl bg-primary/2 group-hover:bg-primary/5 transition-colors">
                        <div className="p-4 rounded-full bg-primary/10 mb-4">
                          <BrainCircuit className="h-8 w-8 text-primary/40" />
                        </div>
                        <p className="text-xs text-muted-foreground font-black uppercase tracking-widest max-w-xs leading-relaxed">
                          Request Deep Analysis to isolate behavioral patterns and quantify threat impact
                        </p>
                     </div>
                   )}
                 </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}