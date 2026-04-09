
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldAlert, Clock, Info, User as UserIcon, AlertCircle, RefreshCw } from 'lucide-react';
import { MOCK_ALERTS, Alert, Severity } from '@/lib/mock-data';
import { threatAlertSummary } from '@/ai/flows/threat-alert-summary-flow';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const SeverityBadge = ({ severity }: { severity: Severity }) => {
  const styles = {
    CRITICAL: 'bg-destructive/20 text-destructive border-destructive/50',
    HIGH: 'bg-orange-500/20 text-orange-500 border-orange-500/50',
    MEDIUM: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50',
    LOW: 'bg-primary/20 text-primary border-primary/50',
  };
  return <Badge variant="outline" className={cn("font-black tracking-wider text-[10px]", styles[severity])}>{severity}</Badge>;
};

export function AlertFeed() {
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS);
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchSummaries = async () => {
    setIsRefreshing(true);
    const newSummaries: Record<string, string> = {};
    for (const alert of alerts) {
      try {
        const result = await threatAlertSummary({
          alertId: alert.id,
          affectedUserIdentifier: alert.user,
          socialNetworks: alert.networks,
          detectedActivityDescription: alert.description
        });
        newSummaries[alert.id] = result.summary;
      } catch (error) {
        newSummaries[alert.id] = alert.description;
      }
    }
    setSummaries(newSummaries);
    setIsRefreshing(false);
  };

  useEffect(() => {
    fetchSummaries();
  }, [alerts]);

  return (
    <Card className="h-full border-border/50 bg-card/20 backdrop-blur-xl flex flex-col overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-4 space-y-0 shrink-0">
        <div className="space-y-1">
          <CardTitle className="text-md font-black flex items-center gap-2 text-white">
            <ShieldAlert className="text-primary h-5 w-5 animate-pulse" />
            LIVE THREAT STREAM
          </CardTitle>
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-[0.2em]">Monitoring 124 Active Nodes</p>
        </div>
        <button 
          onClick={fetchSummaries}
          className="p-2 hover:bg-primary/10 rounded-full transition-colors group"
          disabled={isRefreshing}
        >
          <RefreshCw className={cn("h-4 w-4 text-muted-foreground group-hover:text-primary transition-all", isRefreshing && "animate-spin text-primary")} />
        </button>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full">
          <div className="px-6 pb-6 space-y-4">
            {alerts.map((alert, idx) => (
              <div 
                key={alert.id} 
                className="group p-4 rounded-xl border border-border/40 bg-background/20 hover:bg-background/40 hover:border-primary/40 transition-all cursor-pointer relative overflow-hidden"
              >
                <div className={cn(
                  "absolute top-0 left-0 w-1 h-full transition-opacity opacity-40 group-hover:opacity-100",
                  alert.severity === 'CRITICAL' ? 'bg-destructive' : 'bg-primary'
                )} />
                
                <div className="flex justify-between items-start mb-3">
                  <SeverityBadge severity={alert.severity} />
                  <span className="text-[9px] text-muted-foreground flex items-center gap-1 uppercase tracking-widest font-black">
                    <Clock className="h-3 w-3" />
                    {mounted ? new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '--:--:--'}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                   <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                     <UserIcon className="h-3 w-3 text-primary" />
                   </div>
                   <span className="font-bold text-xs text-white/90">{alert.user}</span>
                   <div className="flex gap-1">
                     {alert.networks.map(n => (
                       <span key={n} className="text-[8px] font-black text-primary bg-primary/5 px-2 py-0.5 rounded border border-primary/10 uppercase">
                         {n}
                       </span>
                     ))}
                   </div>
                </div>

                <div className="relative min-h-[40px]">
                  {summaries[alert.id] ? (
                    <p className="text-xs text-muted-foreground leading-relaxed animate-in fade-in slide-in-from-left-1 duration-500">
                      {summaries[alert.id]}
                    </p>
                  ) : (
                    <div className="flex items-center gap-2 py-2">
                       <RefreshCw className="h-3 w-3 text-primary animate-spin" />
                       <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Synthesizing intelligence...</span>
                    </div>
                  )}
                </div>
                
                <div className="mt-4 pt-3 border-t border-border/20 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-[8px] h-5 border-border/50 text-muted-foreground">ID: {alert.id}</Badge>
                  </div>
                  <button className="text-[10px] font-black uppercase text-primary hover:text-white flex items-center gap-1 tracking-tighter transition-colors">
                    INVESTIGATE <Info className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
