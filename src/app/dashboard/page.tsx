import { Header } from "@/components/header";

export default function DashboardPage() {
  return (
    <>
    <Header />
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="text-muted-foreground">Welcome to your dashboard.</p>
    </div>
    </>
  );
}
