"use client";

import Link from "next/link";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Settings } from "lucide-react";

export function Header() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Icons.logo className="h-6 w-6" />
          <span className="hidden font-bold sm:inline-block">
            NeuroFocus PWA
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
                <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground">Dashboard</Link>
             </nav>
             <Button variant="ghost" size="icon" onClick={() => router.push('/admin')}>
                <Settings className="h-5 w-5" />
                <span className="sr-only">Admin</span>
            </Button>
        </div>
      </div>
    </header>
  );
}
