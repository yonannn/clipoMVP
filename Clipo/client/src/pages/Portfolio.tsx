import { usePortfolio, useCreatePortfolioItem, useDeletePortfolioItem } from "@/hooks/use-portfolio";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle, Trash2, Video, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Portfolio() {
  const { data: items, isLoading } = usePortfolio();
  const createItem = useCreatePortfolioItem();
  const deleteItem = useDeletePortfolioItem();
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [newItem, setNewItem] = useState({ title: "", description: "", videoUrl: "" });

  const handleSubmit = () => {
    if (!newItem.title || !newItem.videoUrl) {
      toast({ title: "Missing fields", description: "Title and Video URL are required", variant: "destructive" });
      return;
    }

    createItem.mutate(newItem, {
      onSuccess: () => {
        setDialogOpen(false);
        setNewItem({ title: "", description: "", videoUrl: "" });
      }
    });
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">My Portfolio</h1>
            <p className="text-muted-foreground mt-2">Showcase your best work to brands.</p>
          </div>
          
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="btn-gradient">
                <PlusCircle className="mr-2 w-4 h-4" /> Add Video
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add to Portfolio</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Video Title</Label>
                  <Input 
                    value={newItem.title} 
                    onChange={(e) => setNewItem({...newItem, title: e.target.value})} 
                    placeholder="e.g. DeFi Protocol Explainer"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Video URL (X, YouTube Shorts, TikTok, or Instagram Reels)</Label>
                  <Input 
                    value={newItem.videoUrl} 
                    onChange={(e) => setNewItem({...newItem, videoUrl: e.target.value})} 
                    placeholder="https://x.com/... or https://youtube.com/shorts/..."
                    data-testid="input-video-url"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea 
                    value={newItem.description} 
                    onChange={(e) => setNewItem({...newItem, description: e.target.value})} 
                    placeholder="Briefly describe your work..."
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit} disabled={createItem.isPending}>
                  {createItem.isPending ? "Adding..." : "Add Video"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="glass-card h-64"><Skeleton className="h-full w-full" /></Card>
            ))}
          </div>
        ) : items && items.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <Card key={item.id} className="glass-card group overflow-hidden border-white/5 hover:border-primary/50 transition-all">
                {/* Video Thumbnail Placeholder */}
                <div className="aspect-video bg-black/40 relative flex items-center justify-center">
                  <Video className="w-12 h-12 text-muted-foreground/30" />
                  <a 
                    href={item.videoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ExternalLink className="w-8 h-8 text-white" />
                  </a>
                </div>
                
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg truncate pr-2">{item.title}</h3>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => deleteItem.mutate(item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-white/5">
            <Video className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-bold mb-2">Your portfolio is empty</h3>
            <p className="text-muted-foreground mb-6">Start adding your best clips to attract brands.</p>
            <Button onClick={() => setDialogOpen(true)} variant="outline">Add First Video</Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
