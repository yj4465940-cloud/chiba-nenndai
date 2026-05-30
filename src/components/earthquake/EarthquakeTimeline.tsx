
'use client';

import { EarthquakeEvent } from '@/lib/earthquake-data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Activity, Info } from 'lucide-react';
import { AIContextButton } from './AIContextButton';

interface EarthquakeTimelineProps {
  events: EarthquakeEvent[];
  eraName: string;
}

export function EarthquakeTimeline({ events, eraName }: EarthquakeTimelineProps) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
        <Info className="w-12 h-12 mb-4 opacity-20" />
        <p>この時代の記録された震度2以上の主な地震はありません。</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative border-l-2 border-primary/30 ml-4 md:ml-8 pl-8 space-y-12 pb-8">
        {events.map((event, index) => (
          <div key={event.id} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] top-4 w-4 h-4 rounded-full bg-primary border-4 border-background group-hover:bg-accent group-hover:scale-125 transition-all duration-300" />
            
            <Card className="bg-card hover:bg-secondary/50 transition-colors border-none shadow-xl overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-2">
                  <Badge variant="outline" className="text-accent border-accent/30 font-body px-3 py-1">
                    <Calendar className="w-3 h-3 mr-1" />
                    {event.date}
                  </Badge>
                  <div className="flex gap-2 items-center text-sm font-bold text-destructive">
                    <Activity className="w-4 h-4" />
                    {event.intensity}
                  </div>
                </div>
                <CardTitle className="text-xl md:text-2xl font-headline flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  {event.location}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-6 font-body">
                  {event.description}
                </p>
                
                <div className="flex justify-end pt-4 border-t border-border">
                  <AIContextButton 
                    era={eraName} 
                    earthquakeDetails={`日付: ${event.date}, 震度: ${event.intensity}, 地点: ${event.location}`}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
