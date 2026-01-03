import { storage } from "./storage";
import { users } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export async function seed() {
  const existingProfiles = await db.select().from(users).limit(1);
  if (existingProfiles.length > 0) return;

  console.log("Seeding database...");

  // Create a demo brand user
  let [brand] = await db.select().from(users).where(eq(users.email, "demo@brand.com"));
  
  if (!brand) {
    [brand] = await db.insert(users).values({
      email: "demo@brand.com",
      firstName: "Demo",
      lastName: "Brand",
      profileImageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Brand",
    } as any).returning();
    
    await storage.createProfile({
      userId: brand.id,
      role: "brand",
      bio: "Top Web3 Brand looking for the best clippers.",
      telegramHandle: "@demo_brand",
      xHandle: "@demo_brand",
    });
  }

  // Create a demo clipper user
  let [clipper] = await db.select().from(users).where(eq(users.email, "clipper@demo.com"));
  if (!clipper) {
    [clipper] = await db.insert(users).values({
      email: "clipper@demo.com",
      firstName: "Pro",
      lastName: "Clipper",
      profileImageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Clipper",
    } as any).returning();

    await storage.createProfile({
      userId: clipper.id,
      role: "clipper",
      bio: "Web3 video editor specialized in short-form content.",
      telegramHandle: "@pro_clipper",
      xHandle: "@pro_clipper",
    });

    // Add portfolio items
    await storage.createPortfolioItem({
      userId: clipper.id,
      title: "DeFi Explainer",
      description: "A short clip about yield farming.",
      videoUrl: "https://x.com/replit/status/123456789",
      thumbnailUrl: "https://placehold.co/600x400/purple/white?text=Clip+1",
    });
  }

  console.log("Database seeded successfully!");
}
