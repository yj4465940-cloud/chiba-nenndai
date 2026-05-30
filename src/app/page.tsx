
'use client';

import { useState } from 'react';
import { CHIBE_ERAS } from '@/lib/earthquake-data';
import { EraSelector } from '@/components/earthquake/EraSelector';
import { EarthquakeTimeline } from '@/components/earthquake/EarthquakeTimeline';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ShieldCheck, Info, Map as MapIcon } from 'lucide-react';

export default function ChibaQuakeChronicle() {
  const [selectedEraId, setSelectedEraId] = useState(CHIBE_ERAS[0].id);
  
  const selectedEra = CHIBE_ERAS.find(e => e.id === selectedEraId) || CHIBE_ERAS[0];

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex h-screen overflow-hidden w-full bg-background font-body">
        <aside className="hidden md:block w-72 h-full">
          <EraSelector 
            selectedEraId={selectedEraId} 
            onSelectEra={setSelectedEraId} 
          />
        </aside>

        <SidebarInset className="flex-1 flex flex-col h-full overflow-hidden">
          <header className="h-20 border-b border-border flex items-center justify-between px-6 md:px-12 shrink-0 bg-background/50 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="md:hidden" />
              <div>
                <h1 className="text-2xl md:text-3xl font-headline font-bold text-foreground">
                  千葉地震年代記 <span className="text-muted-foreground font-normal text-base md:text-lg hidden sm:inline ml-2">Chiba QuakeChronicle</span>
                </h1>
                <p className="text-xs text-muted-foreground md:flex items-center gap-1 hidden">
                  <MapIcon className="w-3 h-3" /> 鎌倉時代から現代までの震度2以上の記録
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 text-xs text-muted-foreground border border-border">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                <span>データ出典: 気象庁・歴史地震資料</span>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="max-w-5xl mx-auto px-6 py-12 md:px-12">
                <div className="mb-12 border-b border-border pb-8">
                  <div className="flex items-baseline gap-4 mb-2">
                    <h2 className="text-4xl font-headline font-bold text-accent">{selectedEra.name}</h2>
                    <span className="text-xl text-muted-foreground font-body tracking-wider">{selectedEra.range}</span>
                  </div>
                  <p className="text-muted-foreground max-w-2xl italic">
                    この時代における千葉県内での主な地震活動と社会の変遷を辿ります。
                  </p>
                </div>

                <EarthquakeTimeline 
                  events={selectedEra.events} 
                  eraName={selectedEra.name}
                />

                <footer className="mt-24 pt-12 border-t border-border/50 text-center">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-12">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-accent">
                        <Info className="w-5 h-5" />
                        <h3 className="font-headline font-bold text-lg">データについて</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        本アプリケーションで提供される情報は、気象庁の地震データベースおよび歴史地震研究会による資料を基に構成されています。明治以前の震度は推定値であり、文献によって解釈が異なる場合があります。
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-accent">
                        <ShieldCheck className="w-5 h-5" />
                        <h3 className="font-headline font-bold text-lg">防災への活用</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        過去の地震記録を学ぶことは、将来の備えに直結します。地質学的特徴や歴史的な被害パターンを理解し、現在の防災対策に役立てましょう。
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground/50 pb-8">
                    &copy; 2024 千葉地震年代記 (Chiba QuakeChronicle). すべての権利を保有。
                  </p>
                </footer>
              </div>
            </ScrollArea>
          </main>
        </SidebarInset>

        {/* Mobile Nav Overlay (Simple list if trigger pressed) */}
        <div className="md:hidden">
          {/* Shaded components already handle mobile menu logic via SidebarProvider */}
        </div>
      </div>
    </SidebarProvider>
  );
}
