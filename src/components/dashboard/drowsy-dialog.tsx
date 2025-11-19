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

interface DrowsyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DrowsyDialog({
  open,
  onOpenChange,
}: DrowsyDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Icons.drowsy className="h-6 w-6 text-blue-500" />
            Feeling a bit tired?
          </AlertDialogTitle>
          <AlertDialogDescription>
            We noticed you might be getting drowsy. Remember to take a break if you need one! A short walk or some fresh air can do wonders.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            Okay, I will
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
