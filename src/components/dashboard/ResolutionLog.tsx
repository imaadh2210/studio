
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { RESOLUTION_LOG } from '@/lib/mock-data';
import { History, Search, Download, CheckCircle2, ShieldCheck, Database, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function ResolutionLog() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Card className="border-border/50 bg-card/20 backdrop-blur-xl overflow-hidden">
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/30 pb-6">
        <div>
          <CardTitle className="text-md font-black flex items-center gap-2 text-white uppercase tracking-wider">
            <Database className="h-5 w-5 text-primary" />
            THREAT ARCHIVE
          </CardTitle>
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-[0.2em] mt-1">Auditable History of Intervention Actions</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
           <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Query audit log..." 
                className="pl-10 h-10 text-xs bg-background/30 border-border/50 focus:border-primary/50 font-medium placeholder:text-muted-foreground/50 transition-all rounded-xl" 
              />
           </div>
           <Button variant="outline" size="sm" className="h-10 text-[10px] font-black uppercase px-6 gap-2 border-primary/20 text-primary hover:bg-primary/10 transition-all rounded-xl">
             <Download className="h-4 w-4" /> EXPORT PDF
           </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-background/40">
            <TableRow className="hover:bg-transparent border-border/50">
              <TableHead className="text-[9px] font-black uppercase text-muted-foreground tracking-widest pl-6">Timestamp / ID</TableHead>
              <TableHead className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Analyst Entity</TableHead>
              <TableHead className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Action Protocol</TableHead>
              <TableHead className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Resulting Outcome</TableHead>
              <TableHead className="text-[9px] font-black uppercase text-muted-foreground tracking-widest text-right pr-6">Status Vector</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {RESOLUTION_LOG.map((log) => (
              <TableRow key={log.id} className="border-border/20 hover:bg-primary/5 transition-all group">
                <TableCell className="pl-6 py-4">
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-white/90">
                      {mounted ? new Date(log.timestamp).toLocaleDateString() : '---'}
                    </p>
                    <p className="text-[10px] font-black text-primary tracking-tighter">{log.alertId}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center">
                       <ShieldCheck className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-[11px] font-black text-white/80">{log.analyst}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-[11px] font-black uppercase tracking-tight text-white/90 bg-primary/10 px-2 py-1 rounded border border-primary/20">{log.action}</span>
                </TableCell>
                <TableCell>
                  <p className="text-[11px] text-muted-foreground italic font-medium max-w-[200px] truncate group-hover:max-w-none transition-all">
                    {log.result}
                  </p>
                </TableCell>
                <TableCell className="text-right pr-6">
                   <div className="flex justify-end">
                     <Badge className="bg-green-500/10 text-green-500 border border-green-500/30 font-black tracking-widest text-[9px] py-1 px-3 flex items-center gap-2 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.1)]">
                       <CheckCircle2 className="h-3 w-3" /> RESOLVED
                     </Badge>
                   </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {RESOLUTION_LOG.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground opacity-40">
             <FileText className="h-12 w-12 mb-4" />
             <p className="text-sm font-black uppercase tracking-widest">No intervention history found</p>
          </div>
        )}
      </CardContent>
      <div className="border-t border-border/30 bg-background/20 p-4 flex justify-between items-center">
        <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Displaying 4/1,284 Resolved Threats</p>
        <div className="flex gap-2">
           <Button variant="ghost" size="sm" className="h-7 text-[9px] font-black text-muted-foreground hover:text-white uppercase tracking-widest">Previous</Button>
           <Button variant="ghost" size="sm" className="h-7 text-[9px] font-black text-primary hover:text-white uppercase tracking-widest">Next</Button>
        </div>
      </div>
    </Card>
  );
}
