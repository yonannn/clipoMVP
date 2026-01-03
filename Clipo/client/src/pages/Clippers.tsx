import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function Clippers() {
  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground" data-testid="text-clippers-title">
            Browse Clippers
          </h1>
          <p className="text-muted-foreground mt-2">
            Discover talented video creators for your projects
          </p>
        </div>

        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <Users className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p>Coming Soon</p>
            <p className="text-sm mt-2">Browse and review clippers in the next update</p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
