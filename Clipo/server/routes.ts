import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth First
  await setupAuth(app);
  registerAuthRoutes(app);

  // Helper middleware to get current user ID
  const requireAuth = (req: any, res: any, next: any) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(401).json({ message: "Unauthorized" });
  };

  // Profiles
  app.get(api.profiles.get.path, async (req, res) => {
    const profile = await storage.getProfile(req.params.userId);
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.json(profile);
  });

  app.post(api.profiles.create.path, requireAuth, async (req: any, res) => {
    try {
      const input = api.profiles.create.input.parse(req.body);
      // Ensure user doesn't already have a profile
      const existing = await storage.getProfile(req.user.claims.sub);
      if (existing) {
        return res.status(400).json({ message: "Profile already exists" });
      }
      
      const profile = await storage.createProfile({
        ...input,
        userId: req.user.claims.sub
      });
      res.status(201).json(profile);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.put(api.profiles.update.path, requireAuth, async (req: any, res) => {
    try {
      const input = api.profiles.update.input.parse(req.body);
      const profile = await storage.updateProfile(req.user.claims.sub, input);
      res.json(profile);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Portfolio
  app.get(api.portfolio.list.path, async (req, res) => {
    const items = await storage.getPortfolioItems(req.params.userId);
    res.json(items);
  });

  app.post(api.portfolio.create.path, requireAuth, async (req: any, res) => {
    try {
      const input = api.portfolio.create.input.parse(req.body);
      // Thumbnail generation placeholder logic
      const videoUrl = input.videoUrl;
      let thumbnailUrl = "https://placehold.co/600x400/purple/white?text=Clip+Preview";
      
      if (videoUrl.includes("youtube.com") || videoUrl.includes("youtu.be")) {
        thumbnailUrl = "https://placehold.co/600x400/red/white?text=YouTube+Short";
      } else if (videoUrl.includes("tiktok.com")) {
        thumbnailUrl = "https://placehold.co/600x400/black/white?text=TikTok";
      } else if (videoUrl.includes("instagram.com")) {
        thumbnailUrl = "https://placehold.co/600x400/orange/white?text=IG+Reel";
      } else if (videoUrl.includes("x.com") || videoUrl.includes("twitter.com")) {
        thumbnailUrl = "https://placehold.co/600x400/blue/white?text=X+Clip";
      }

      const item = await storage.createPortfolioItem({
        title: input.title,
        description: input.description,
        videoUrl: input.videoUrl,
        thumbnailUrl: thumbnailUrl,
        userId: req.user.claims.sub
      });
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.delete(api.portfolio.delete.path, requireAuth, async (req, res) => {
    await storage.deletePortfolioItem(Number(req.params.id));
    res.status(204).send();
  });

  // Reviews
  app.post(api.reviews.create.path, requireAuth, async (req: any, res) => {
    try {
      const input = api.reviews.create.input.parse(req.body);
      const review = await storage.createReview({
        ...input,
        reviewerId: req.user.claims.sub
      });
      res.status(201).json(review);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get(api.reviews.listForUser.path, async (req, res) => {
    const reviews = await storage.getReviewsForUser(req.params.userId);
    res.json(reviews);
  });

  return httpServer;
}
