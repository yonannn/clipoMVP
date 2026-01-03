import { useAuth } from "@/hooks/use-auth";
import { useReviewsForUser } from "@/hooks/use-reviews";
import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Star } from "lucide-react";

export default function Reviews() {
  const { user } = useAuth();
  const { data: reviews, isLoading } = useReviewsForUser(user?.id || "");

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground" data-testid="text-reviews-title">
            My Reviews
          </h1>
          <p className="text-muted-foreground mt-2">
            See what brands have said about your work
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        ) : reviews && reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} data-testid={`card-review-${review.id}`}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={review.reviewer?.profileImageUrl || undefined} />
                      <AvatarFallback>
                        {review.reviewer?.firstName?.charAt(0) || 'B'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <p className="font-semibold">
                          {review.reviewer?.firstName} {review.reviewer?.lastName}
                        </p>
                        <div className="flex items-center gap-1">
                          {renderStars(review.rating)}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : ''}
                      </p>
                      {review.comment && (
                        <p className="mt-3 text-foreground">{review.comment}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <Star className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>No reviews yet</p>
              <p className="text-sm mt-2">Reviews from brands will appear here</p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
