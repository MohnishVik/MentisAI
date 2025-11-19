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

interface ConfusedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const quiz = {
  topic: "Signal Processing",
  question: "Why is a stable signal important for data analysis?",
};

export function ConfusedDialog({
  open,
  onOpenChange,
}: ConfusedDialogProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [analogy, setAnalogy] = useState<string | null>(null);

  const handleGenerateAnalogy = async () => {
    setIsLoading(true);
    setAnalogy(null);
    try {
      const result = await getAnalogyAction({
        topic: quiz.topic,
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
            <Icons.confused className="h-6 w-6 text-gray-500" />
            Signal Unclear
          </AlertDialogTitle>
          <AlertDialogDescription>
            The EEG signals are a bit noisy right now. Let's try to refocus with a quick question.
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
            disabled={isLoading}
          >
            {isLoading && (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            )}
            Help me understand
          </Button>
          <AlertDialogCancel onClick={() => setAnalogy(null)}>
            Got it
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
