import { Header } from "@/components/header";

export default function ProfilePage() {
  return (
    <>
      <Header />
      <div className="container mx-auto p-4 md:p-8">
        <h1 className="text-3xl font-bold tracking-tight">User Profile</h1>
        <p className="text-muted-foreground">Manage your account settings.</p>
      </div>
    </>
  );
}
