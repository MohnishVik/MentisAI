import { Header } from "@/components/header";

export default function AdminPage() {
  return (
    <>
    <Header />
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
      <p className="text-muted-foreground">Manage users and system settings.</p>
    </div>
    </>
  );
}
