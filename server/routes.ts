import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNewsArticleSchema, insertAlertSchema, insertContactSchema, insertStrategyNoteSchema, insertSurveyResponseSchema, insertExternalSurveySchema, insertBusinessSurveySchema, insertPartnerSurveySchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // News Articles
  app.get("/api/news", async (_req, res) => {
    const articles = await storage.getNewsArticles();
    res.json(articles);
  });

  app.get("/api/news/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
    const article = await storage.getNewsArticle(id);
    if (!article) return res.status(404).json({ message: "Article not found" });
    res.json(article);
  });

  app.post("/api/news", async (req, res) => {
    try {
      const data = insertNewsArticleSchema.parse(req.body);
      const article = await storage.createNewsArticle(data);
      res.status(201).json(article);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ message: fromZodError(e).message });
      }
      throw e;
    }
  });

  // Alerts
  app.get("/api/alerts", async (_req, res) => {
    const activeAlerts = await storage.getActiveAlerts();
    res.json(activeAlerts);
  });

  app.post("/api/alerts", async (req, res) => {
    try {
      const data = insertAlertSchema.parse(req.body);
      const alert = await storage.createAlert(data);
      res.status(201).json(alert);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ message: fromZodError(e).message });
      }
      throw e;
    }
  });

  // Contact Submissions
  app.post("/api/contact", async (req, res) => {
    try {
      const data = insertContactSchema.parse(req.body);
      const submission = await storage.createContactSubmission(data);
      res.status(201).json(submission);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ message: fromZodError(e).message });
      }
      throw e;
    }
  });

  // Strategy Notes
  app.get("/api/strategy-notes", async (req, res) => {
    const sectionId = req.query.sectionId as string | undefined;
    const notes = await storage.getStrategyNotes(sectionId);
    res.json(notes);
  });

  app.post("/api/strategy-notes", async (req, res) => {
    try {
      const data = insertStrategyNoteSchema.parse(req.body);
      const note = await storage.createStrategyNote(data);
      res.status(201).json(note);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ message: fromZodError(e).message });
      }
      throw e;
    }
  });

  // Survey Responses
  app.post("/api/survey", async (req, res) => {
    try {
      const data = insertSurveyResponseSchema.parse(req.body);
      const response = await storage.createSurveyResponse(data);
      res.status(201).json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ message: fromZodError(e).message });
      }
      throw e;
    }
  });

  app.get("/api/survey", async (_req, res) => {
    const responses = await storage.getSurveyResponses();
    res.json(responses);
  });

  // External Survey Responses
  app.post("/api/survey-external", async (req, res) => {
    try {
      const data = insertExternalSurveySchema.parse(req.body);
      const response = await storage.createExternalSurveyResponse(data);
      res.status(201).json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ message: fromZodError(e).message });
      }
      throw e;
    }
  });

  app.get("/api/survey-external", async (_req, res) => {
    const responses = await storage.getExternalSurveyResponses();
    res.json(responses);
  });

  // Business Survey Responses
  app.post("/api/survey-business", async (req, res) => {
    try {
      const data = insertBusinessSurveySchema.parse(req.body);
      const response = await storage.createBusinessSurveyResponse(data);
      res.status(201).json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ message: fromZodError(e).message });
      }
      throw e;
    }
  });

  app.get("/api/survey-business", async (_req, res) => {
    const responses = await storage.getBusinessSurveyResponses();
    res.json(responses);
  });

  // Partner Survey Responses
  app.post("/api/survey-partner", async (req, res) => {
    try {
      const data = insertPartnerSurveySchema.parse(req.body);
      const response = await storage.createPartnerSurveyResponse(data);
      res.status(201).json(response);
    } catch (e) {
      if (e instanceof ZodError) {
        return res.status(400).json({ message: fromZodError(e).message });
      }
      throw e;
    }
  });

  app.get("/api/survey-partner", async (_req, res) => {
    const responses = await storage.getPartnerSurveyResponses();
    res.json(responses);
  });

  return httpServer;
}
