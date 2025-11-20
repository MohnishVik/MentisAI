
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
import type { FocusState } from '@/lib/brain';

const quizQuestions = [
  {
    question:
      'Which part of the brain is primarily responsible for processing visual information?',
    options: ['Temporal Lobe', 'Occipital Lobe', 'Parietal Lobe'],
    correctAnswer: 'B',
    explanation:
      'The Occipital Lobe, located at the back of the head, is the visual processing center of the brain.',
  },
  {
    question: 'What is the main function of a neuron?',
    options: [
      'To transmit nerve impulses',
      'To produce hormones',
      'To digest nutrients',
    ],
    correctAnswer: 'A',
    explanation:
      'Neurons are specialized cells that transmit electrical and chemical signals, forming the basis of the nervous system.',
  },
  {
    question: 'What is the role of the myelin sheath around an axon?',
    options: [
      'To store energy',
      'To fight infections',
      'To speed up nerve impulses',
    ],
    correctAnswer: 'C',
    explanation:
      'The myelin sheath acts as an insulator, allowing electrical impulses to transmit quickly and efficiently along the nerve cells.',
  },
];

export function InterventionDialog() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [activeQuiz, setActiveQuiz] = useState(quizQuestions[0]);
  const { toast } = useToast();
  
  // The context now provides the intervention state and a function to close it.
  const { interventionType, isDialogOpen, closeIntervention } = useEEG();

  // Use a ref to hold the intervention type so it doesn't change during the dialog's lifecycle.
  const triggeredState = useRef<FocusState | null>(null);

  useEffect(() => {
    // When the dialog is told to open, latch the intervention type.
    if (isDialogOpen && interventionType) {
      triggeredState.current = interventionType;
      
      // If the intervention is a quiz, pick a new random question.
      if (interventionType === 'distracted') {
        setActiveQuiz(quizQuestions[Math.floor(Math.random() * quizQuestions.length)]);
      }
      // Reset local state for the new dialog instance.
      setSelectedAnswer(null);
    }
  }, [isDialogOpen, interventionType]);


  // This single handler now manages closing the dialog for all cases.
  // The context handles the cooldown logic.
  const handleClose = () => {
    closeIntervention();
  };

  const handleGenerateAnalogy = async () => {
    setIsGenerating(true);
    try {
      const analogy = await generateAnalogy({ topic: "The Hippocampus" });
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
      handleClose(); // Close dialog after action
    }
  };

  const handleQuizAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    const isCorrect = answer === activeQuiz.correctAnswer;

    setTimeout(() => {
      toast({
        title: isCorrect ? 'Correct!' : 'Not Quite!',
        description: isCorrect
          ? "Great job! You're back on track."
          : activeQuiz.explanation,
        variant: isCorrect ? 'default' : 'destructive',
      });
      handleClose(); // Close dialog after action
    }, 500);
  };

  const renderContent = () => {
    switch (triggeredState.current) {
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
              <h4 className="mb-3 font-semibold">{activeQuiz.question}</h4>
              <div className="space-y-2">
                {activeQuiz.options.map((option, index) => {
                  const optionLetter = String.fromCharCode(65 + index);
                  return (
                    <Button
                      key={optionLetter}
                      variant="outline"
                      className={cn(
                        'h-auto w-full justify-start py-3 text-left',
                        selectedAnswer === optionLetter ? 'border-primary ring-2 ring-primary' : ''
                      )}
                      onClick={() => handleQuizAnswer(optionLetter)}
                      disabled={!!selectedAnswer}
                    >
                      <span className="mr-3 font-bold">{optionLetter})</span>{' '}
                      {option}
                    </Button>
                  );
                })}
              </div>
            </div>
            <AlertDialogFooter>
              <Button variant="ghost" onClick={handleClose} disabled={!!selectedAnswer}>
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
        // This case should not happen if logic is correct, but it's a safe fallback.
        return null; 
    }
  };

  return (
    // The dialog's open state is now directly controlled by the context.
    // onOpenChange is not needed as the context handles closing.
    <AlertDialog open={isDialogOpen}>
      <AlertDialogContent>{renderContent()}</AlertDialogContent>
    </AlertDialog>
  );
}
