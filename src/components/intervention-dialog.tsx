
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

interface InterventionDialogProps {
  isOpen: boolean;
}

export function InterventionDialog({ isOpen }: InterventionDialogProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setIsDialogOpen(true);
    }
  }, [isOpen]);

  const handleGenerateAnalogy = async () => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast({
      title: 'Analogy Generated!',
      description:
        'Learning is like building a house. Each new concept is a brick. Keep building!',
    });
    setIsGenerating(false);
  };

  const handleClose = () => {
    setIsDialogOpen(false);
  };

  return (
    <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you feeling distracted?</AlertDialogTitle>
          <AlertDialogDescription>
            It looks like your focus has drifted. Here are a couple of things
            that might help you get back on track.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="space-y-4 py-4">
          <div className="rounded-lg border p-4">
            <h4 className="font-semibold">Quick Quiz</h4>
            <p className="text-sm text-muted-foreground mb-2">
              What is the primary function of the hippocampus?
            </p>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                A) Emotional regulation
              </Button>
              <Button variant="outline" className="w-full justify-start">
                B) Memory formation
              </Button>
              <Button variant="outline" className="w-full justify-start">
                C) Motor control
              </Button>
            </div>
          </div>
          <div className="rounded-lg border p-4">
            <h4 className="font-semibold">Need a new perspective?</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Sometimes a different angle is all you need. Get a simplified
              analogy for the current topic.
            </p>
            <Button onClick={handleGenerateAnalogy} disabled={isGenerating} className="w-full">
              {isGenerating && <Icons.spinner className="animate-spin mr-2" />}
              Generate Analogy
            </Button>
          </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogAction onClick={handleClose}>I'm Focused Now</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
