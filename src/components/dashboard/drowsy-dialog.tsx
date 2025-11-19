"use client";

import { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getAnalogyAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Icons } from "@/components/icons";
import { quizzes } from "@/lib/quizzes";
import type { Quiz } from "@/lib/quizzes";

interface DrowsyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DrowsyDialog({
  open,
  onOpenChange,
}: DrowsyDialogProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    if (open) {
      // Pick a random fun fact question
      const funFactQuizzes = quizzes.filter(q => q.topic.toLowerCase().includes('fun fact'));
      if (funFactQuizzes.length > 0) {
        setQuiz(funFactQuizzes[Math.floor(Math.random() * funFactQuizzes.length)]);
      } else {
        // Fallback to any quiz
        setQuiz(quizzes[Math.floor(Math.random() * quizzes.length)]);
      }
      setAnswer(null); // Reset answer
    }
  }, [open]);

  const handleGetAnswer = async () => {
    if (!quiz) return;
    setIsLoading(true);
    setAnswer(null);
    try {
      const result = await getAnalogyAction({
        topic: quiz.topic,
        question: `Answer this question: ${quiz.question}`,
      });
      if (result.error) {
        toast({
          title: "Error Getting Answer",
          description: result.error,
          variant: "destructive",
        });
      } else if (result.analogy) {
        setAnswer(result.analogy);
      }
    } catch (error: any) {
      toast({
        title: "An Unexpected Error Occurred",
        description: error.message || "Could not get the answer.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Icons.drowsy className="h-6 w-6 text-blue-500" />
            Feeling a bit tired?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Let's wake up your brain with a quick fun fact!
          </AlertDialogDescription>
        </AlertDialogHeader>

        {quiz && (
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <p className="text-foreground">{quiz.question}</p>
            </CardContent>
          </Card>
        )}

        {answer && (
          <Card>
            <CardContent className="p-4 space-y-2">
              <h4 className="font-semibold">Answer:</h4>
              <p className="text-sm text-muted-foreground">{answer}</p>
            </CardContent>
          </Card>
        )}

        <AlertDialogFooter className="sm:justify-between">
          <Button
            onClick={handleGetAnswer}
            disabled={isLoading || !quiz}
          >
            {isLoading && (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            )}
            Reveal Answer
          </Button>
          <AlertDialogCancel onClick={() => setAnswer(null)}>
            I'm awake!
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
