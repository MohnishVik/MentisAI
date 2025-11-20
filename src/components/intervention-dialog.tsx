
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
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Icons } from './icons';
import { useEEG } from '@/logic/eeg-context';
import { cn } from '@/lib/utils';

interface InterventionDialogProps {
  isOpen: boolean;
}

export function InterventionDialog({ isOpen }: InterventionDialogProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const { toast } = useToast();
  const { state } = useEEG();

  useEffect(() => {
    if (isOpen) {
      setIsDialogOpen(true);
      setSelectedAnswer(null); // Reset selection when dialog opens
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsDialogOpen(false);
  };

  const handleGenerateAnalogy = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast({
      title: 'Analogy Generated!',
      description:
        'Think of the hippocampus like a librarian. It doesn\'t store all the books (memories) itself, but it knows exactly where to find them on the shelves of your brain.',
    });
    setIsGenerating(false);
    handleClose();
  };
  
  const handleQuizAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    const isCorrect = answer === 'B';
    toast({
      title: isCorrect ? 'Correct!' : 'Not Quite!',
      description: isCorrect 
        ? 'Great job! You\'re back on track.'
        : 'The hippocampus is primarily involved in memory formation.',
      variant: isCorrect ? 'default' : 'destructive',
    });
    setTimeout(() => handleClose(), 500);
  };


  const renderContent = () => {
    switch (state) {
      case 'distracted':
        return (
          <>
            <AlertDialogHeader>
              <AlertDialogTitle>Quick Check-in</AlertDialogTitle>
              <AlertDialogDescription>
                It seems your focus has drifted. A quick question to get you back on track.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="rounded-lg border p-4">
              <h4 className="font-semibold mb-3">
                What is the primary function of the hippocampus?
              </h4>
              <div className="space-y-2">
                <Button variant={selectedAnswer === 'A' ? 'secondary' : 'outline'} className="w-full justify-start" onClick={() => handleQuizAnswer('A')}>
                  A) Emotional regulation
                </Button>
                <Button variant={selectedAnswer === 'B' ? 'secondary' : 'outline'} className="w-full justify-start" onClick={() => handleQuizAnswer('B')}>
                  B) Memory formation
                </Button>
                <Button variant={selectedAnswer === 'C' ? 'secondary' : 'outline'} className="w-full justify-start" onClick={() => handleQuizAnswer('C')}>
                  C) Motor control
                </Button>
              </div>
            </div>
            <AlertDialogFooter>
              <Button variant="ghost" onClick={handleClose}>Dismiss</Button>
            </AlertDialogFooter>
          </>
        );
      case 'confused':
         return (
           <>
            <AlertDialogHeader>
              <AlertDialogTitle>Feeling a bit lost?</AlertDialogTitle>
              <AlertDialogDescription>
                Sometimes a different angle is all you need. Let's try to simplify the current topic with an analogy.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="space-y-4 py-4">
               <Button onClick={handleGenerateAnalogy} disabled={isGenerating} className="w-full">
                {isGenerating && <Icons.spinner className="animate-spin mr-2" />}
                Generate Analogy
              </Button>
            </div>
            <AlertDialogFooter>
              <AlertDialogAction onClick={handleClose}>I'm Focused Now</AlertDialogAction>
            </AlertDialogFooter>
           </>
         );
      case 'drowsy':
        return (
           <>
            <AlertDialogHeader>
              <AlertDialogTitle>Feeling Drowsy?</AlertDialogTitle>
              <AlertDialogDescription>
                Your energy levels seem to be dipping. Maybe a short break, a stretch, or a glass of water could help?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction onClick={handleClose}>Okay, I'll Re-engage</AlertDialogAction>
            </AlertDialogFooter>
           </>
        );
      default:
        return null;
    }
  };

  return (
    <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <AlertDialogContent>
        {renderContent()}
      </AlertDialogContent>
    </AlertDialog>
  );
}
