import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSessionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all counsellors
  app.get("/api/counsellors", async (req, res) => {
    try {
      const counsellors = await storage.getAllCounsellors();
      res.json(counsellors);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch counsellors" });
    }
  });

  // Get single counsellor
  app.get("/api/counsellors/:id", async (req, res) => {
    try {
      const counsellor = await storage.getCounsellor(req.params.id);
      if (!counsellor) {
        return res.status(404).json({ error: "Counsellor not found" });
      }
      res.json(counsellor);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch counsellor" });
    }
  });

  // Create a new session
  app.post("/api/sessions", async (req, res) => {
    try {
      const validatedData = insertSessionSchema.parse(req.body);
      const session = await storage.createSession(validatedData);
      res.json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create session" });
    }
  });

  // Get session by ID
  app.get("/api/sessions/:id", async (req, res) => {
    try {
      const session = await storage.getSession(req.params.id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch session" });
    }
  });

  // Get all sessions
  app.get("/api/sessions", async (req, res) => {
    try {
      const sessions = await storage.getAllSessions();
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch sessions" });
    }
  });

  // Update session (for adding messages, changing status, etc.)
  app.patch("/api/sessions/:id", async (req, res) => {
    try {
      const session = await storage.updateSession(req.params.id, req.body);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to update session" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
