import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSessionSchema } from "@shared/schema";
import { z } from "zod";
import { generateCounsellorResponse } from "./openai";
import Stripe from "stripe";

// Initialize Stripe - using javascript_stripe blueprint
const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2025-09-30.clover" })
  : null;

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

  // AI Chat - send message and get response
  app.post("/api/chat", async (req, res) => {
    try {
      const { sessionId, message } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: "Message is required" });
      }

      // Get existing session or create a new one
      let session = sessionId ? await storage.getSession(sessionId) : null;
      
      if (!session) {
        session = await storage.createSession({
          type: 'ai',
          price: 29,
          messages: [],
        });
      }

      // Get messages from session
      const messages = Array.isArray(session.messages) ? session.messages : [];
      
      // Add user message
      const userMessage = { role: 'user' as const, content: message };
      messages.push(userMessage);

      // Get AI response using OpenAI integration
      let aiResponse: string;
      try {
        aiResponse = await generateCounsellorResponse(messages);
      } catch (error: any) {
        return res.status(503).json({ 
          error: error.message || "AI service temporarily unavailable" 
        });
      }

      // Add AI response
      const assistantMessage = { role: 'assistant' as const, content: aiResponse };
      messages.push(assistantMessage);

      // Update session with new messages
      await storage.updateSession(session.id, { messages });

      res.json({
        sessionId: session.id,
        message: aiResponse,
      });
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  // Stripe payment intent for one-time session payments
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      if (!stripe) {
        return res.status(503).json({ 
          error: "Payment processing not configured. Please add Stripe keys." 
        });
      }

      const { amount, sessionType, counsellorId } = req.body;
      
      if (!amount || typeof amount !== 'number') {
        return res.status(400).json({ error: "Valid amount is required" });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
        metadata: {
          sessionType: sessionType || 'ai',
          counsellorId: counsellorId || '',
        },
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Payment intent error:", error);
      res.status(500).json({ 
        error: "Error creating payment intent: " + (error.message || "Unknown error")
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
