"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Icons } from "@/components/icons";

interface ConfusedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ConfusedDialog({
  open,
  onOpenChange,
}: ConfusedDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Icons.confused className="h-6 w-6 text-gray-500" />
            Signal Unclear
          </AlertDialogTitle>
          <AlertDialogDescription>
            The EEG signals are a bit noisy right now. Please try to stay still for a moment while we recalibrate.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            Got it
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
