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
import type { UserState } from "@/lib/types";
import { quizzes } from "@/lib/quizzes";
import type { Quiz } from "@/lib/quizzes";

interface InterventionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lastState: UserState;
}

export function InterventionDialog({
  open,
  onOpenChange,
  lastState,
}: InterventionDialogProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [analogy, setAnalogy] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    if (open) {
      // Pick a random quiz when the dialog opens
      setQuiz(quizzes[Math.floor(Math.random() * quizzes.length)]);
      setAnalogy(null); // Reset analogy
    }
  }, [open]);

  const handleGenerateAnalogy = async () => {
    if (!quiz) return;
    setIsLoading(true);
    setAnalogy(null);
    try {
      const result = await getAnalogyAction({
        topic: quiz.topic,
        question: quiz.question,
      });
      if (result.error) {
        toast({
          title: "Error Generating Analogy",
          description: result.error,
          variant: "destructive",
        });
      } else if (result.analogy) {
        setAnalogy(result.analogy);
      }
    } catch (error: any) {
      toast({
        title: "An Unexpected Error Occurred",
        description: error.message || "Could not generate analogy.",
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
            <Icons.distracted className="h-6 w-6 text-yellow-500" />
            Time for a quick refresh!
          </AlertDialogTitle>
          <AlertDialogDescription>
            We noticed your state shifted to '{lastState}'. Let's try a quick
            question to help you refocus.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {quiz && (
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <p className="text-sm font-medium mb-2">Topic: {quiz.topic}</p>
              <p className="text-foreground">{quiz.question}</p>
            </CardContent>
          </Card>
        )}

        {analogy && (
          <Card>
            <CardContent className="p-4 space-y-2">
              <h4 className="font-semibold">Here's an analogy:</h4>
              <p className="text-sm text-muted-foreground">{analogy}</p>
            </CardContent>
          </Card>
        )}

        <AlertDialogFooter className="sm:justify-between">
          <Button
            onClick={handleGenerateAnalogy}
            disabled={isLoading || !quiz}
          >
            {isLoading && (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            )}
            Generate Analogy
          </Button>
          <AlertDialogCancel onClick={() => setAnalogy(null)}>
            Got it, I'm focused.
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
