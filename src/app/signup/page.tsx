
import Link from "next/link";
import { SignupForm } from "@/components/auth/signup-form";
import { Icons } from "@/components/icons";

export default function SignupPage() {
  return (
    <div
      className="container flex h-screen w-screen flex-col items-center justify-center"
      suppressHydrationWarning
    >
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <Icons.logo className="mx-auto h-8 w-8" />
          <h1 className="text-2xl font-semibold tracking-tight">
            Create an Account
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter your details below to create your account
          </p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}
