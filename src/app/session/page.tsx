import { Header } from "@/components/header";
import { ProtectedRoute } from "@/components/protected-route";

export default function SessionPage() {
  return (
    <ProtectedRoute>
      <Header />
      <div className="container mx-auto p-4 md:p-8">
        <h1 className="text-3xl font-bold tracking-tight">Learning Session</h1>
        <p className="text-muted-foreground">Your session is active.</p>
      </div>
    </ProtectedRoute>
  );
}
