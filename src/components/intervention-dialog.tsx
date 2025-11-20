
'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from './ui/button';
import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Icons } from './icons';
import { useEEG } from '@/logic/eeg-context';
import { cn } from '@/lib/utils';
import { generateAnalogy } from '@/ai/generate-analogy';

const COOLDOWN_PERIOD = 10000; // 10 seconds

export function InterventionDialog() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const { toast } = useToast();
  const { state } = useEEG();
  const lastInterventionTime = useRef<number>(0);

  useEffect(() => {
    const now = Date.now();
    if (
      (state === 'distracted' || state === 'confused' || state === 'drowsy') &&
      !isDialogOpen &&
      now - lastInterventionTime.current > COOLDOWN_PERIOD
    ) {
      setIsDialogOpen(true);
      setSelectedAnswer(null);
    }
  }, [state, isDialogOpen]);

  const handleClose = () => {
    setIsDialogOpen(false);
    lastInterventionTime.current = Date.now();
  };

  const handleGenerateAnalogy = async () => {
    setIsGenerating(true);
    try {
      const analogy = await generateAnalogy({ topic: 'hippocampus' });
      toast({
        title: 'Analogy Generated!',
        description: analogy,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: (error as Error).message || 'Could not generate analogy.',
      });
    } finally {
      setIsGenerating(false);
      handleClose();
    }
  };

  const handleQuizAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    const isCorrect = answer === 'B';

    setTimeout(() => {
      toast({
        title: isCorrect ? 'Correct!' : 'Not Quite!',
        description: isCorrect
          ? "Great job! You're back on track."
          : 'The hippocampus is primarily involved in memory formation.',
        variant: isCorrect ? 'default' : 'destructive',
      });
      handleClose();
    }, 500);
  };

  const renderContent = () => {
    switch (state) {
      case 'distracted':
        return (
          <>
            <AlertDialogHeader>
              <AlertDialogTitle>Quick Check-in</AlertDialogTitle>
              <AlertDialogDescription>
                It seems your focus has drifted. A quick question to get you
                back on track.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="my-4 rounded-lg border p-4">
              <h4 className="mb-3 font-semibold">
                What is the primary function of the hippocampus?
              </h4>
              <div className="space-y-2">
                <Button
                  variant={selectedAnswer === 'A' ? 'secondary' : 'outline'}
                  className={cn(
                    'h-auto w-full justify-start py-3 text-left',
                    selectedAnswer === 'A' && 'bg-secondary/80'
                  )}
                  onClick={() => handleQuizAnswer('A')}
                >
                  <span className="mr-3 font-bold">A)</span> Emotional
                  regulation
                </Button>
                <Button
                  variant={selectedAnswer === 'B' ? 'secondary' : 'outline'}
                  className={cn(
                    'h-auto w-full justify-start py-3 text-left',
                    selectedAnswer === 'B' && 'bg-secondary/80'
                  )}
                  onClick={() => handleQuizAnswer('B')}
                >
                  <span className="mr-3 font-bold">B)</span> Memory formation
                </Button>
                <Button
                  variant={selectedAnswer === 'C' ? 'secondary' : 'outline'}
                  className={cn(
                    'h-auto w-full justify-start py-3 text-left',
                    selectedAnswer === 'C' && 'bg-secondary/80'
                  )}
                  onClick={() => handleQuizAnswer('C')}
                >
                  <span className="mr-3 font-bold">C)</span> Motor control
                </Button>
              </div>
            </div>
            <AlertDialogFooter>
              <Button variant="ghost" onClick={handleClose}>
                Dismiss
              </Button>
            </AlertDialogFooter>
          </>
        );
      case 'confused':
        return (
          <>
            <AlertDialogHeader>
              <AlertDialogTitle>Feeling a bit lost?</AlertDialogTitle>
              <AlertDialogDescription>
                Sometimes a different angle is all you need. Let's try to
                simplify the current topic with an analogy.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="space-y-4 py-4">
              <Button
                onClick={handleGenerateAnalogy}
                disabled={isGenerating}
                className="w-full"
              >
                {isGenerating && (
                  <Icons.spinner className="mr-2 animate-spin" />
                )}
                Generate Analogy
              </Button>
            </div>
            <AlertDialogFooter>
              <Button variant="ghost" onClick={handleClose}>
                Dismiss
              </Button>
            </AlertDialogFooter>
          </>
        );
      case 'drowsy':
        return (
          <>
            <AlertDialogHeader>
              <AlertDialogTitle>Feeling Drowsy?</AlertDialogTitle>
              <AlertDialogDescription>
                Your energy levels seem to be dipping. Maybe a short break, a
                stretch, or a glass of water could help?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction onClick={handleClose}>
                Okay, I'll Re-engage
              </AlertDialogAction>
            </AlertDialogFooter>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <AlertDialogContent>{renderContent()}</AlertDialogContent>
    </AlertDialog>
  );
}
