import type { Express } from "express";
import { createServer, type Server } from "http";
import { createHash } from "crypto";
import { storage } from "./storage";
import { insertNewsArticleSchema, insertAlertSchema, insertContactSchema, insertStrategyNoteSchema, insertSurveyResponseSchema, insertExternalSurveySchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";
import { loadCsvData, getWeeklyTrends, getYearOverYearComparison, getDrugTrends, getArrestTrends, getSummaryStats, getCampingData, getAllDataAsContext } from "./dashboardData";
import { loadSurveyData, loadSurveyComments } from "./surveyAnalysis";
import type { CommentGroup } from "./surveyAnalysis";
import { chatWithData, generateInsights, generateStrategicAnalysis } from "./openai";


export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  loadCsvData();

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

  app.patch("/api/strategy-notes/:id/implement", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
    const { implementationNote } = req.body || {};
    const note = await storage.markStrategyNoteImplemented(id, implementationNote);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  });

  app.post("/api/strategy-notes/mark-all-implemented", async (req, res) => {
    const notes = await storage.getStrategyNotes();
    const results = await Promise.all(
      notes.filter(n => !n.implemented).map(n => storage.markStrategyNoteImplemented(n.id))
    );
    res.json({ marked: results.length });
  });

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

  app.get("/api/survey-results/summary", async (_req, res) => {
    try {
      const summary = loadSurveyData();
      res.json(summary);
    } catch (err) {
      console.error("Failed to load survey results:", err);
      res.status(500).json({ error: "Failed to load survey results" });
    }
  });

  app.get("/api/survey-results/comments", async (_req, res) => {
    try {
      const comments = loadSurveyComments();
      res.json(comments);
    } catch (err) {
      console.error("Failed to load survey comments:", err);
      res.status(500).json({ error: "Failed to load survey comments" });
    }
  });

  const themesCache: Record<string, any> = {};

  app.post("/api/survey-results/themes", async (req, res) => {
    try {
      const { questionIndex, refresh } = req.body as { questionIndex: number; refresh?: boolean };
      const comments = loadSurveyComments();
      if (questionIndex < 0 || questionIndex >= comments.length) {
        return res.status(400).json({ error: "Invalid question index" });
      }

      const group = comments[questionIndex];
      const cacheKey = `themes-${questionIndex}`;

      if (!refresh && themesCache[cacheKey]) {
        return res.json(themesCache[cacheKey]);
      }

      const responseSample = group.responses.slice(0, 150).map((r, i) => `${i + 1}. ${r}`).join("\n");

      const { default: OpenAI } = await import("openai");
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

      const result = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are an expert organizational psychologist analyzing police department survey responses. Your job is to identify the major recurring themes in the open-ended responses provided. For each theme:
1. Give it a clear, concise name (3-7 words)
2. Estimate how many of the responses relate to that theme
3. Provide 2-3 brief, representative example quotes (verbatim from the responses, keep under 100 chars each)

Return EXACTLY this JSON structure:
{
  "themes": [
    { "theme": "Theme Name", "count": 25, "examples": ["quote 1", "quote 2"] }
  ]
}

Rules:
- Identify 3-8 themes max, ordered by frequency (most common first)
- Counts should roughly add up to the total number of responses (some responses may span multiple themes)
- Keep theme names actionable and specific to policing/department context
- Do not include personally identifying information in examples
- If a response mentions names, replace with [Name] or omit that example`
          },
          {
            role: "user",
            content: `Analyze ${group.responses.length} responses to the question: "${group.shortLabel}"\n\nFull question: "${group.question}"\n\nResponses:\n${responseSample}`
          }
        ],
        temperature: 0.2,
        max_tokens: 2000,
        response_format: { type: "json_object" },
      });

      const parsed = JSON.parse(result.choices[0]?.message?.content || "{}");
      const themeSummary = {
        question: group.question,
        shortLabel: group.shortLabel,
        source: group.source,
        respondentType: group.respondentType,
        themes: parsed.themes || [],
        totalResponses: group.responses.length,
      };

      themesCache[cacheKey] = themeSummary;
      res.json(themeSummary);
    } catch (err) {
      console.error("Failed to generate themes:", err);
      res.status(500).json({ error: "Failed to generate theme analysis" });
    }
  });

  app.get("/api/dashboard/trends", async (req, res) => {
    const startDate = req.query.startDate as string | undefined;
    const endDate = req.query.endDate as string | undefined;
    res.json(getWeeklyTrends(startDate, endDate));
  });

  app.get("/api/dashboard/year-comparison", async (_req, res) => {
    res.json(getYearOverYearComparison());
  });

  app.get("/api/dashboard/drugs", async (req, res) => {
    const startDate = req.query.startDate as string | undefined;
    const endDate = req.query.endDate as string | undefined;
    res.json(getDrugTrends(startDate, endDate));
  });

  app.get("/api/dashboard/arrests", async (req, res) => {
    const startDate = req.query.startDate as string | undefined;
    const endDate = req.query.endDate as string | undefined;
    res.json(getArrestTrends(startDate, endDate));
  });

  app.get("/api/dashboard/summary", async (req, res) => {
    const startDate = req.query.startDate as string | undefined;
    const endDate = req.query.endDate as string | undefined;
    res.json(getSummaryStats(startDate, endDate));
  });

  app.get("/api/dashboard/camping", async (req, res) => {
    const startDate = req.query.startDate as string | undefined;
    const endDate = req.query.endDate as string | undefined;
    res.json(getCampingData(startDate, endDate));
  });

  app.get("/api/dashboard/strategic-analysis", async (req, res) => {
    try {
      const startDate = req.query.startDate as string | undefined;
      const endDate = req.query.endDate as string | undefined;
      const dataContext = getAllDataAsContext(startDate, endDate);
      const dataHash = createHash("md5").update(dataContext).digest("hex");
      const forceRefresh = req.query.refresh === "true";

      const dbCached = await storage.getAiCache("strategic-analysis", dataHash);
      if (!forceRefresh) {
        if (dbCached) {
          return res.json(JSON.parse(dbCached.result));
        }
        return res.status(404).json({ message: "No cached analysis available" });
      }

      const analysisRaw = await generateStrategicAnalysis(dataContext);
      const cleaned = analysisRaw.replace(/^```json\s*/g, "").replace(/\s*```$/g, "").trim();
      let analysis;
      try {
        analysis = JSON.parse(cleaned);
      } catch {
        console.error("Failed to parse strategic analysis JSON:", cleaned.substring(0, 200));
        return res.status(502).json({ message: "AI returned invalid format. Please try again." });
      }
      if (!analysis.callsToAction || !Array.isArray(analysis.callsToAction)) {
        return res.status(502).json({ message: "AI response missing required structure. Please try again." });
      }
      await storage.setAiCache("strategic-analysis", dataHash, JSON.stringify(analysis));
      res.json(analysis);
    } catch (e: any) {
      console.error("Error generating strategic analysis:", e);
      res.status(500).json({ message: "Failed to generate strategic analysis", error: e.message });
    }
  });

  app.get("/api/dashboard/insights", async (req, res) => {
    try {
      const startDate = req.query.startDate as string | undefined;
      const endDate = req.query.endDate as string | undefined;
      const dataContext = getAllDataAsContext(startDate, endDate);
      const dataHash = createHash("md5").update(dataContext).digest("hex");
      const forceRefresh = req.query.refresh === "true";

      const dbCachedInsights = await storage.getAiCache("insights", dataHash);
      if (!forceRefresh) {
        if (dbCachedInsights) {
          return res.json(JSON.parse(dbCachedInsights.result));
        }
        return res.status(404).json({ message: "No cached insights available" });
      }

      const insightsRaw = await generateInsights(dataContext);
      let cleaned = insightsRaw.replace(/^```json\s*/g, "").replace(/\s*```$/g, "").trim();
      cleaned = cleaned.replace(/,\s*([}\]])/g, "$1");
      let parsed;
      try {
        parsed = JSON.parse(cleaned);
      } catch {
        const arrayMatch = cleaned.match(/\[[\s\S]*\]/);
        if (arrayMatch) {
          parsed = JSON.parse(arrayMatch[0].replace(/,\s*([}\]])/g, "$1"));
        } else {
          throw new Error("AI returned invalid JSON for insights");
        }
      }
      const insights = Array.isArray(parsed) ? parsed : (parsed.insights || parsed);
      await storage.setAiCache("insights", dataHash, JSON.stringify(insights));
      res.json(insights);
    } catch (e: any) {
      console.error("Error generating insights:", e);
      res.status(500).json({ message: "Failed to generate insights", error: e.message });
    }
  });

  app.post("/api/dashboard/chat", async (req, res) => {
    try {
      const { messages, sessionId, startDate, endDate } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ message: "messages array is required" });
      }

      const dataContext = getAllDataAsContext(startDate, endDate);
      const response = await chatWithData(messages, dataContext);

      if (sessionId) {
        const userMsg = messages[messages.length - 1];
        if (userMsg) {
          await storage.createChatMessage({ sessionId, role: "user", content: userMsg.content });
        }
        await storage.createChatMessage({ sessionId, role: "assistant", content: response });
      }

      res.json({ response });
    } catch (e: any) {
      console.error("Error in chat:", e);
      res.status(500).json({ message: "Failed to get AI response", error: e.message });
    }
  });

  app.get("/api/dashboard/chat/:sessionId", async (req, res) => {
    const messages = await storage.getChatMessages(req.params.sessionId);
    res.json(messages);
  });

  app.delete("/api/dashboard/chat/:sessionId", async (req, res) => {
    await storage.clearChatSession(req.params.sessionId);
    res.json({ success: true });
  });

  return httpServer;
}
