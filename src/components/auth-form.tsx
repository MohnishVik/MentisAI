"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Icons } from "@/components/icons";
import {
  signInWithGoogle,
  signUpWithEmail,
  signInWithEmail,
  updateUserConsent,
} from "@/lib/firebase";
import type { User } from "firebase/auth";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";

type UserAuthFormProps = React.HTMLAttributes<HTMLDivElement>;
type AuthStep = "auth" | "consent";

const authSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
});

const consentSchema = z.object({
  analytics: z.boolean().default(false),
  llm: z.boolean().default(false),
  recordings: z.boolean().default(false),
});

type AuthFormValues = z.infer<typeof authSchema>;
type ConsentFormValues = z.infer<typeof consentSchema>;

export function AuthForm({ className, ...props }: UserAuthFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isGoogleLoading, setIsGoogleLoading] = React.useState<boolean>(false);
  const [step, setStep] = React.useState<AuthStep>("auth");
  const [newUser, setNewUser] = React.useState<User | null>(null);

  const authForm = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: "", password: "" },
  });

  const consentForm = useForm<ConsentFormValues>({
    resolver: zodResolver(consentSchema),
    defaultValues: { analytics: false, llm: false, recordings: false },
  });

  async function handleAuth(
    values: AuthFormValues,
    action: "signIn" | "signUp"
  ) {
    setIsLoading(true);
    try {
      let user;
      if (action === "signUp") {
        user = await signUpWithEmail(values.email, values.password);
        if (user) {
          setNewUser(user);
          setStep("consent");
        }
      } else {
        user = await signInWithEmail(values.email, values.password);
        if (user) {
          router.push("/dashboard");
        }
      }
    } catch (error: any) {
      toast({
        title: "Authentication Failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setIsGoogleLoading(true);
    try {
      const user = await signInWithGoogle();
      if (user) {
        // A more robust solution would check if consent is already set
        setNewUser(user);
        setStep("consent");
      }
    } catch (error: any) {
      toast({
        title: "Google Sign-In Failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsGoogleLoading(false);
    }
  }

  async function onConsentSubmit(values: ConsentFormValues) {
    if (!newUser) return;
    setIsLoading(true);
    try {
      await updateUserConsent(newUser.uid, values);
      toast({
        title: "Consent Saved",
        description: "Welcome to NeuroFocus!",
      });
      router.push("/dashboard");
    } catch (error: any) {
      toast({
        title: "Error Saving Consent",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  if (step === "consent") {
    return (
      <Card className={cn("w-full max-w-md", className)}>
        <CardHeader>
          <CardTitle>Privacy & Consent</CardTitle>
          <CardDescription>
            We respect your privacy. Please configure how your data is used.
            These settings can be changed at any time.
          </CardDescription>
        </CardHeader>
        <Form {...consentForm}>
          <form onSubmit={consentForm.handleSubmit(onConsentSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={consentForm.control}
                name="analytics"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Allow Anonymous Analytics</FormLabel>
                      <p className="text-sm text-muted-foreground">
                        Help us improve by sending anonymous usage data. No
                        personal or EEG data is ever sent.
                      </p>
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={consentForm.control}
                name="llm"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Enable AI-Powered Analogies</FormLabel>
                      <p className="text-sm text-muted-foreground">
                        Allow the app to send intervention topics to a Large
                        Language Model (LLM) to generate helpful analogies.
                      </p>
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={consentForm.control}
                name="recordings"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Enable Session Recordings (Optional)</FormLabel>
                      <p className="text-sm text-muted-foreground">
                        Allow recording simulated EEG data for future analysis.
                        This is for demo purposes only.
                      </p>
                    </div>
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && (
                  <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
                )}
                Confirm and Continue
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    );
  }

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome to NeuroFocus
        </h1>
        <p className="text-sm text-muted-foreground">
          Sign in or create an account to begin
        </p>
      </div>
      <Form {...authForm}>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-4"
        >
          <FormField
            control={authForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="name@example.com"
                    type="email"
                    autoCapitalize="none"
                    autoComplete="email"
                    autoCorrect="off"
                    disabled={isLoading || isGoogleLoading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={authForm.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Password</FormLabel>
                <FormControl>
                  <Input
                    placeholder="password"
                    type="password"
                    disabled={isLoading || isGoogleLoading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-2 gap-2">
            <Button
              disabled={isLoading || isGoogleLoading}
              onClick={authForm.handleSubmit((values) => handleAuth(values, "signIn"))}
            >
              {isLoading && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
              Sign In
            </Button>
            <Button
              variant="secondary"
              disabled={isLoading || isGoogleLoading}
              onClick={authForm.handleSubmit((values) => handleAuth(values, "signUp"))}
            >
              Sign Up
            </Button>
          </div>
        </form>
      </Form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>
      <Button
        variant="outline"
        type="button"
        disabled={isLoading || isGoogleLoading}
        onClick={handleGoogleSignIn}
      >
        {isGoogleLoading ? (
          <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Icons.google className="mr-2 h-4 w-4" />
        )}{" "}
        Google
      </Button>
    </div>
  );
}
