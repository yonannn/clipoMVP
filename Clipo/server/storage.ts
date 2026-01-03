import { db } from "./db";
import { 
  profiles, portfolioItems, reviews, users,
  type Profile, type InsertProfile,
  type PortfolioItem, type InsertPortfolioItem,
  type Review, type InsertReview,
  type User
} from "@shared/schema";
import { eq, desc, avg } from "drizzle-orm";

export interface IStorage {
  getProfile(userId: string): Promise<Profile | undefined>;
  createProfile(data: InsertProfile & { userId: string }): Promise<Profile>;
  updateProfile(userId: string, data: Partial<InsertProfile>): Promise<Profile>;
  getPortfolioItems(userId: string): Promise<PortfolioItem[]>;
  createPortfolioItem(item: InsertPortfolioItem & { userId: string }): Promise<PortfolioItem>;
  deletePortfolioItem(id: number): Promise<void>;
  createReview(data: InsertReview & { reviewerId: string }): Promise<Review>;
  getReviewsForUser(userId: string): Promise<(Review & { reviewer: User | null })[]>;
}

export class DatabaseStorage implements IStorage {
  async getProfile(userId: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.userId, userId));
    return profile;
  }

  async createProfile(data: InsertProfile & { userId: string }): Promise<Profile> {
    const [inserted] = await db.insert(profiles).values(data).returning();
    return inserted;
  }

  async updateProfile(userId: string, data: Partial<InsertProfile>): Promise<Profile> {
    const [updated] = await db.update(profiles).set(data).where(eq(profiles.userId, userId)).returning();
    return updated;
  }

  async getPortfolioItems(userId: string): Promise<PortfolioItem[]> {
    return await db.select().from(portfolioItems).where(eq(portfolioItems.userId, userId)).orderBy(desc(portfolioItems.createdAt));
  }

  async createPortfolioItem(item: InsertPortfolioItem & { userId: string }): Promise<PortfolioItem> {
    const [inserted] = await db.insert(portfolioItems).values(item).returning();
    return inserted;
  }

  async deletePortfolioItem(id: number): Promise<void> {
    await db.delete(portfolioItems).where(eq(portfolioItems.id, id));
  }

  async createReview(data: InsertReview & { reviewerId: string }): Promise<Review> {
    const [review] = await db.insert(reviews).values(data).returning();
    
    // Update average rating for the reviewee
    const [res] = await db.select({ val: avg(reviews.rating) }).from(reviews).where(eq(reviews.revieweeId, data.revieweeId));
    if (res.val) {
      await db.update(profiles).set({ averageRating: Number(res.val) }).where(eq(profiles.userId, data.revieweeId));
    }
    
    return review;
  }

  async getReviewsForUser(userId: string): Promise<(Review & { reviewer: User | null })[]> {
    const res = await db.select().from(reviews).leftJoin(users, eq(reviews.reviewerId, users.id)).where(eq(reviews.revieweeId, userId)).orderBy(desc(reviews.createdAt));
    return res.map(r => ({ ...r.reviews, reviewer: r.users }));
  }
}

export const storage = new DatabaseStorage();
