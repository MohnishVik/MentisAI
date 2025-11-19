"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-provider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Icons } from "@/components/icons";
import { updateUserConsent, getUserConsent } from "@/lib/firebase";
import type { UserConsent } from "@/lib/types";

const consentSchema = z.object({
  analytics: z.boolean().default(false),
  llm: z.boolean().default(false),
  recordings: z.boolean().default(false),
});

type ConsentFormValues = z.infer<typeof consentSchema>;

export default function SettingsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [formLoading, setFormLoading] = useState(true);

  const form = useForm<ConsentFormValues>({
    resolver: zodResolver(consentSchema),
    defaultValues: { analytics: false, llm: false, recordings: false },
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/");
    } else if (user) {
      getUserConsent(user.uid).then((consent) => {
        if (consent) {
          form.reset(consent);
        }
        setFormLoading(false);
      });
    }
  }, [user, authLoading, router, form]);

  async function onSubmit(values: ConsentFormValues) {
    if (!user) return;
    setFormLoading(true);
    try {
      await updateUserConsent(user.uid, values);
      toast({
        title: "Settings Saved",
        description: "Your consent preferences have been updated.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      });
    } finally {
      setFormLoading(false);
    }
  }

  if (authLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Icons.spinner className="h-10 w-10 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-10">
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>
            Manage your privacy and data sharing preferences.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {formLoading ? (
            <div className="flex justify-center p-8">
              <Icons.spinner className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="analytics"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Allow Anonymous Analytics</FormLabel>
                        <FormDescription>
                          Help us improve by sending anonymous usage data. No personal or EEG data is ever sent.
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="llm"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Enable AI-Powered Analogies</FormLabel>
                        <FormDescription>
                          Allow the app to send intervention topics to a Large Language Model (LLM) to generate helpful analogies.
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="recordings"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Enable Session Recordings</FormLabel>
                        <FormDescription>
                          Allow recording simulated EEG data for future analysis. This is for demo purposes only.
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={formLoading}>
                  {formLoading && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
