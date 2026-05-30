
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, BookOpen } from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { aiHistoricalContextExplanation } from '@/ai/flows/ai-historical-context-explanation-flow';
import { ScrollArea } from '@/components/ui/scroll-area';

interface AIContextButtonProps {
  era: string;
  earthquakeDetails: string;
}

export function AIContextButton({ era, earthquakeDetails }: AIContextButtonProps) {
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleExplain = async () => {
    setLoading(true);
    setOpen(true);
    try {
      const result = await aiHistoricalContextExplanation({ era, earthquakeDetails });
      setExplanation(result.explanation);
    } catch (error) {
      console.error('AI Explanation failed', error);
      setExplanation('歴史解説の生成中にエラーが発生しました。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button 
        variant="outline" 
        size="sm" 
        className="gap-2 hover:bg-accent hover:text-accent-foreground border-accent/20"
        onClick={handleExplain}
      >
        <Sparkles className="w-4 h-4" />
        <span className="font-headline">AI歴史背景解説</span>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl bg-card border-accent/20">
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline flex items-center gap-2 text-accent">
              <BookOpen className="w-6 h-6" />
              歴史的背景と社会への影響
            </DialogTitle>
            <DialogDescription className="text-muted-foreground font-body">
              {era} の地震が当時の社会にどのような影響を与えたか、AIが解説します。
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 min-h-[200px] flex flex-col justify-center">
            {loading ? (
              <div className="flex flex-col items-center gap-4 text-accent">
                <Loader2 className="w-8 h-8 animate-spin" />
                <p className="animate-pulse">歴史文書を読み解いています...</p>
              </div>
            ) : (
              <ScrollArea className="max-h-[50vh] pr-4">
                <div className="prose prose-invert prose-plum max-w-none">
                  <p className="whitespace-pre-wrap leading-relaxed text-foreground/90 font-body">
                    {explanation}
                  </p>
                </div>
              </ScrollArea>
            )}
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>閉じる</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
