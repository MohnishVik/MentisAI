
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
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [activeQuiz, setActiveQuiz] = useState(quizQuestions[0]);
  
  const { toast } = useToast();
  const { state, isInterventionActive, setInterventionActive } = useEEG();
  const triggeredState = useRef<string | null>(null);


  useEffect(() => {
    if (
      (state === 'distracted' || state === 'confused' || state === 'drowsy') &&
      !isInterventionActive && !isDialogOpen
    ) {
      // Capture the state that triggered the dialog
      triggeredState.current = state;
      
      if (state === 'distracted') {
        setActiveQuiz(quizQuestions[Math.floor(Math.random() * quizQuestions.length)]);
      }

      setIsDialogOpen(true);
      setInterventionActive(true);
      setSelectedAnswer(null);
    }
  }, [state, isInterventionActive, isDialogOpen, setInterventionActive]);

  const handleClose = () => {
    setIsDialogOpen(false);
    // This will start the cooldown period in the context
    setInterventionActive(false); 
  };

  const handleGenerateAnalogy = async () => {
    setIsGenerating(true);
    try {
      const analogy = await generateAnalogy({ topic: activeQuiz.question });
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
    const isCorrect = answer === activeQuiz.correctAnswer;

    setTimeout(() => {
      toast({
        title: isCorrect ? 'Correct!' : 'Not Quite!',
        description: isCorrect
          ? "Great job! You're back on track."
          : activeQuiz.explanation,
        variant: isCorrect ? 'default' : 'destructive',
      });
      handleClose();
    }, 500);
  };

  const renderContent = () => {
    // Use the state that was captured when the dialog was triggered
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
                Generate Analogy for the Last Question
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
        // This can happen if the dialog is somehow opened without a trigger state
        return (
           <AlertDialogHeader>
              <AlertDialogTitle>Attention Check</AlertDialogTitle>
              <AlertDialogDescription>
                Please refocus on your learning session.
              </AlertDialogDescription>
              <AlertDialogFooter>
                 <AlertDialogAction onClick={handleClose}>
                    Dismiss
                  </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogHeader>
        );
    }
  };

  return (
    <AlertDialog open={isDialogOpen}>
      <AlertDialogContent>{renderContent()}</AlertDialogContent>
    </AlertDialog>
  );
}
