import { useAuth } from "@/hooks/use-auth";
import { useMyProfile, useUpdateProfile } from "@/hooks/use-profiles";
import { Layout } from "@/components/Layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { Loader2, Save } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();
  const { data: profile, isLoading } = useMyProfile();
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();
  
  const [bio, setBio] = useState("");
  const [xHandle, setXHandle] = useState("");
  const [telegramHandle, setTelegramHandle] = useState("");

  useEffect(() => {
    if (profile) {
      setBio(profile.bio || "");
      setXHandle(profile.xHandle || "");
      setTelegramHandle(profile.telegramHandle || "");
    }
  }, [profile]);

  const handleSave = () => {
    updateProfile.mutate({ bio, xHandle, telegramHandle }, {
      onSuccess: () => {
        toast({ title: "Profile updated", description: "Your changes have been saved." });
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to update profile.", variant: "destructive" });
      }
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8 max-w-2xl">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground" data-testid="text-profile-title">
            My Profile
          </h1>
          <p className="text-muted-foreground mt-2">
            Update your account information and social handles
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Account Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={user?.profileImageUrl || undefined} />
                <AvatarFallback className="text-xl">{user?.firstName?.charAt(0) || 'U'}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-lg">{user?.firstName} {user?.lastName}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
                <p className="text-xs text-muted-foreground capitalize mt-1">Role: {profile?.role}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="mt-1"
                  data-testid="input-bio"
                />
              </div>

              <div>
                <Label htmlFor="xHandle">X (Twitter) Username</Label>
                <Input
                  id="xHandle"
                  value={xHandle}
                  onChange={(e) => setXHandle(e.target.value)}
                  placeholder="@username"
                  className="mt-1"
                  data-testid="input-x-handle"
                />
              </div>

              <div>
                <Label htmlFor="telegramHandle">Telegram Username</Label>
                <Input
                  id="telegramHandle"
                  value={telegramHandle}
                  onChange={(e) => setTelegramHandle(e.target.value)}
                  placeholder="@username"
                  className="mt-1"
                  data-testid="input-telegram-handle"
                />
              </div>

              <Button 
                onClick={handleSave} 
                disabled={updateProfile.isPending}
                className="w-full sm:w-auto"
                data-testid="button-save-profile"
              >
                {updateProfile.isPending ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
