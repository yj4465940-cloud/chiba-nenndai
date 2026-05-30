
'use client';

import { CHIBE_ERAS, EraInfo } from '@/lib/earthquake-data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { History } from 'lucide-react';

interface EraSelectorProps {
  selectedEraId: string;
  onSelectEra: (id: string) => void;
}

export function EraSelector({ selectedEraId, onSelectEra }: EraSelectorProps) {
  return (
    <div className="space-y-4 p-4 border-r border-border h-full bg-sidebar">
      <div className="flex items-center gap-2 mb-8">
        <History className="text-accent w-6 h-6" />
        <h2 className="text-xl font-headline font-bold text-accent">時代区分</h2>
      </div>
      <div className="flex flex-col gap-2">
        {CHIBE_ERAS.map((era) => (
          <Button
            key={era.id}
            variant={selectedEraId === era.id ? 'default' : 'ghost'}
            className={cn(
              "justify-start text-left w-full h-auto py-3 px-4 transition-all duration-300",
              selectedEraId === era.id 
                ? "bg-primary text-primary-foreground shadow-lg scale-[1.02]" 
                : "hover:bg-muted text-muted-foreground"
            )}
            onClick={() => onSelectEra(era.id)}
          >
            <div className="flex flex-col">
              <span className="font-headline text-lg">{era.name}</span>
              <span className="text-xs opacity-70 font-body">{era.range}</span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
