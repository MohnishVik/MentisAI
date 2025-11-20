import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';

export default function Home() {
  return (
    <div className="flex h-screen flex-col items-center justify-center space-y-6">
      <Icons.logo className="h-16 w-16 text-primary" />
      <h1 className="text-4xl font-bold tracking-tight">Welcome to Mentis AI</h1>
      <p className="text-lg text-muted-foreground">
        The adaptive learning platform of the future.
      </p>
      <div className="flex items-center space-x-4">
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
