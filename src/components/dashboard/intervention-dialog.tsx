"use client";

import { useState } from "react";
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
import type { AppUser, UserState } from "@/lib/types";

interface InterventionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: AppUser;
  lastState: UserState;
}

const quiz = {
  topic: "React Hooks",
  question: "What is the primary purpose of the `useEffect` hook in React?",
};

export function InterventionDialog({
  open,
  onOpencha
nge,
  user,
  lastState,
}: InterventionDialogProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [analogy, setAnalogy] = useState<string | null>(null);

  const handleGenerateAnalogy = async () => {
    if (!user.consent?.llm) {
      toast({
        title: "Consent Required",
        description:
          "Please enable 'AI-Powered Analogies' in your settings to use this feature.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setAnalogy(null);
    try {
      const result = await getAnalogyAction({
        topic: quiz.topic,
        uid: user.uid,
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
      setIsLoading.false);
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

        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <p className="text-sm font-medium mb-2">Topic: {quiz.topic}</p>
            <p className="text-foreground">{quiz.question}</p>
          </CardContent>
        </Card>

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
            disabled={isLoading || !user.consent?.llm}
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
