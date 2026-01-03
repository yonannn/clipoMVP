import { useAuth } from "@/hooks/use-auth";
import { useMyProfile } from "@/hooks/use-profiles";
import { Layout } from "@/components/Layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Star, 
  Video, 
  User,
  ArrowRight
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: profile } = useMyProfile();

  const isClipper = profile?.role === 'clipper';
  const isBrand = profile?.role === 'brand';

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground" data-testid="text-welcome">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{user?.firstName || 'User'}</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            {isClipper ? "Manage your portfolio and see your reviews." : "Find and review talented clippers."}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isClipper && (
            <>
              <Card className="hover-elevate cursor-pointer" data-testid="card-portfolio">
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                  <CardTitle className="text-lg font-medium">My Portfolio</CardTitle>
                  <Video className="w-5 h-5 text-primary" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Showcase your best clips to potential clients
                  </p>
                  <Link href="/portfolio">
                    <Button variant="outline" size="sm" data-testid="button-view-portfolio">
                      View Portfolio
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover-elevate cursor-pointer" data-testid="card-reviews">
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                  <CardTitle className="text-lg font-medium">My Reviews</CardTitle>
                  <Star className="w-5 h-5 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Average Rating: <span className="text-foreground font-semibold">{profile?.averageRating?.toFixed(1) || '0.0'}</span> / 5
                  </p>
                  <Link href="/reviews">
                    <Button variant="outline" size="sm" data-testid="button-view-reviews">
                      View Reviews
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </>
          )}

          {isBrand && (
            <Card className="hover-elevate cursor-pointer" data-testid="card-browse-clippers">
              <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                <CardTitle className="text-lg font-medium">Browse Clippers</CardTitle>
                <User className="w-5 h-5 text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Find talented video creators for your projects
                </p>
                <Link href="/clippers">
                  <Button variant="outline" size="sm" data-testid="button-browse-clippers">
                    Browse
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}

          <Card className="hover-elevate cursor-pointer" data-testid="card-profile">
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-lg font-medium">My Profile</CardTitle>
              <User className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Update your bio, handles, and account info
              </p>
              <Link href="/profile">
                <Button variant="outline" size="sm" data-testid="button-edit-profile">
                  Edit Profile
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Info Section */}
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-2">Getting Started with Clipo</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              {isClipper ? (
                <>
                  <li>1. Add clips to your portfolio (X, YouTube Shorts, TikTok, Instagram Reels)</li>
                  <li>2. Complete your profile with X and Telegram handles</li>
                  <li>3. Wait for brands to discover and review your work</li>
                </>
              ) : (
                <>
                  <li>1. Browse clipper portfolios to find talent</li>
                  <li>2. Review clippers with star ratings and feedback</li>
                  <li>3. Contact clippers directly via their social handles</li>
                </>
              )}
            </ul>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
