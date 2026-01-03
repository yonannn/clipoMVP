import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useCreateProfile } from "@/hooks/use-profiles";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProfileSchema } from "@shared/schema";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Loader2, Video, Briefcase, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Schema for the onboarding form - strictly pick what we need
const onboardingSchema = insertProfileSchema.pick({
  role: true,
  bio: true,
  twitterHandle: true,
  discordHandle: true,
});

type OnboardingValues = z.infer<typeof onboardingSchema>;

export default function Onboarding() {
  const { user } = useAuth();
  const createProfile = useCreateProfile();
  
  const form = useForm<OnboardingValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      role: "clipper",
      bio: "",
      twitterHandle: "",
      discordHandle: "",
    },
  });

  const onSubmit = (data: OnboardingValues) => {
    createProfile.mutate(data);
  };

  const selectedRole = form.watch("role");

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 font-body">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      <Card className="glass-card max-w-2xl w-full relative z-10 border-white/10">
        <CardHeader className="text-center space-y-2 pb-8">
          <div className="mx-auto w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-xl mb-4">
            C
          </div>
          <CardTitle className="text-3xl font-display font-bold">Welcome, {user?.firstName}!</CardTitle>
          <CardDescription className="text-lg">Let's set up your profile to get started.</CardDescription>
        </CardHeader>
        
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem className="space-y-4">
                    <FormLabel className="text-base font-semibold">I am a...</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-2 gap-4"
                      >
                        <div>
                          <RadioGroupItem value="clipper" id="clipper" className="peer sr-only" />
                          <Label
                            htmlFor="clipper"
                            className={cn(
                              "flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-6 hover:bg-accent/5 hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all h-full",
                              selectedRole === 'clipper' ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
                            )}
                          >
                            <Video className="mb-3 h-8 w-8" />
                            <div className="font-bold text-lg mb-1">Web3 Clipper</div>
                            <p className="text-sm text-muted-foreground text-center">I edit videos and want to find work</p>
                            {selectedRole === 'clipper' && <CheckCircle2 className="mt-3 text-primary w-5 h-5" />}
                          </Label>
                        </div>

                        <div>
                          <RadioGroupItem value="brand" id="brand" className="peer sr-only" />
                          <Label
                            htmlFor="brand"
                            className={cn(
                              "flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-6 hover:bg-accent/5 hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all h-full",
                              selectedRole === 'brand' ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
                            )}
                          >
                            <Briefcase className="mb-3 h-8 w-8" />
                            <div className="font-bold text-lg mb-1">Brand / Protocol</div>
                            <p className="text-sm text-muted-foreground text-center">I want to hire clippers & creators</p>
                            {selectedRole === 'brand' && <CheckCircle2 className="mt-3 text-primary w-5 h-5" />}
                          </Label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bio</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us a bit about yourself..." 
                          className="bg-background/50 border-input min-h-[100px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="twitterHandle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Twitter / X Handle</FormLabel>
                        <FormControl>
                          <Input placeholder="@username" className="bg-background/50" {...field} value={field.value || ''} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="discordHandle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Discord Username</FormLabel>
                        <FormControl>
                          <Input placeholder="username#0000" className="bg-background/50" {...field} value={field.value || ''} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full btn-gradient py-6 text-lg"
                disabled={createProfile.isPending}
              >
                {createProfile.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Creating Profile...
                  </>
                ) : (
                  "Complete Setup"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
