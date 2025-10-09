import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const counsellors = pgTable("counsellors", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  title: text("title").notNull(),
  image: text("image").notNull(),
  specialties: text("specialties").array().notNull(),
  rating: integer("rating").notNull(),
  reviewCount: integer("review_count").notNull(),
  bio: text("bio").notNull(),
  available: integer("available").notNull().default(1),
  price: integer("price").notNull(),
});

export const sessions = pgTable("sessions", {
  id: varchar("id").primaryKey(),
  type: text("type").notNull(), // 'ai' | 'human'
  counsellorId: varchar("counsellor_id"),
  price: integer("price").notNull(),
  status: text("status").notNull().default('active'), // 'active' | 'completed' | 'scheduled'
  scheduledDate: text("scheduled_date"),
  scheduledTime: text("scheduled_time"),
  messages: jsonb("messages").default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertCounsellorSchema = createInsertSchema(counsellors).omit({
  id: true,
});

export const insertSessionSchema = createInsertSchema(sessions).omit({
  id: true,
  createdAt: true,
}).extend({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Counsellor = typeof counsellors.$inferSelect;
export type InsertCounsellor = z.infer<typeof insertCounsellorSchema>;
export type Session = typeof sessions.$inferSelect;
export type InsertSession = z.infer<typeof insertSessionSchema>;
