import {
  type NewsArticle, type InsertNewsArticle, newsArticles,
  type Alert, type InsertAlert, alerts,
  type ContactSubmission, type InsertContact, contactSubmissions,
  type StrategyNote, type InsertStrategyNote, strategyNotes,
  type SurveyResponse, type InsertSurveyResponse, surveyResponses,
  type ExternalSurveyResponse, type InsertExternalSurvey, externalSurveyResponses,
  type DashboardDataset, type InsertDataset, dashboardDatasets,
  type DashboardChatMessage, type InsertChatMessage, dashboardChatMessages,
  type DashboardAiCache, dashboardAiCache,
} from "@shared/schema";
import { db } from "./db";
import { desc, eq, and } from "drizzle-orm";

export interface IStorage {
  getNewsArticles(): Promise<NewsArticle[]>;
  getNewsArticle(id: number): Promise<NewsArticle | undefined>;
  createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle>;

  getActiveAlerts(): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;

  createContactSubmission(contact: InsertContact): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;

  getStrategyNotes(sectionId?: string): Promise<StrategyNote[]>;
  createStrategyNote(note: InsertStrategyNote): Promise<StrategyNote>;
  markStrategyNoteImplemented(id: number, implementationNote?: string): Promise<StrategyNote | undefined>;

  createSurveyResponse(response: InsertSurveyResponse): Promise<SurveyResponse>;
  getSurveyResponses(): Promise<SurveyResponse[]>;

  createExternalSurveyResponse(response: InsertExternalSurvey): Promise<ExternalSurveyResponse>;
  getExternalSurveyResponses(): Promise<ExternalSurveyResponse[]>;

  getDatasets(): Promise<DashboardDataset[]>;
  getDataset(id: number): Promise<DashboardDataset | undefined>;
  createDataset(dataset: InsertDataset): Promise<DashboardDataset>;
  deleteDataset(id: number): Promise<boolean>;

  getChatMessages(sessionId: string): Promise<DashboardChatMessage[]>;
  createChatMessage(msg: InsertChatMessage): Promise<DashboardChatMessage>;
  clearChatSession(sessionId: string): Promise<void>;

  getAiCache(cacheType: string, dataHash: string): Promise<DashboardAiCache | undefined>;
  setAiCache(cacheType: string, dataHash: string, result: string): Promise<DashboardAiCache>;
}

export class DatabaseStorage implements IStorage {
  async getNewsArticles(): Promise<NewsArticle[]> {
    return db.select().from(newsArticles).orderBy(desc(newsArticles.publishedAt));
  }

  async getNewsArticle(id: number): Promise<NewsArticle | undefined> {
    const [article] = await db.select().from(newsArticles).where(eq(newsArticles.id, id));
    return article;
  }

  async createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle> {
    const [created] = await db.insert(newsArticles).values(article).returning();
    return created;
  }

  async getActiveAlerts(): Promise<Alert[]> {
    return db.select().from(alerts).where(eq(alerts.active, true)).orderBy(desc(alerts.createdAt));
  }

  async createAlert(alert: InsertAlert): Promise<Alert> {
    const [created] = await db.insert(alerts).values(alert).returning();
    return created;
  }

  async createContactSubmission(contact: InsertContact): Promise<ContactSubmission> {
    const [created] = await db.insert(contactSubmissions).values(contact).returning();
    return created;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.submittedAt));
  }

  async getStrategyNotes(sectionId?: string): Promise<StrategyNote[]> {
    if (sectionId) {
      return db.select().from(strategyNotes).where(eq(strategyNotes.sectionId, sectionId)).orderBy(desc(strategyNotes.createdAt));
    }
    return db.select().from(strategyNotes).orderBy(desc(strategyNotes.createdAt));
  }

  async createStrategyNote(note: InsertStrategyNote): Promise<StrategyNote> {
    const [created] = await db.insert(strategyNotes).values(note).returning();
    return created;
  }

  async markStrategyNoteImplemented(id: number, implementationNote?: string): Promise<StrategyNote | undefined> {
    const [updated] = await db.update(strategyNotes)
      .set({ implemented: true, implementedAt: new Date(), implementationNote: implementationNote || null })
      .where(eq(strategyNotes.id, id))
      .returning();
    return updated;
  }

  async createSurveyResponse(response: InsertSurveyResponse): Promise<SurveyResponse> {
    const [created] = await db.insert(surveyResponses).values(response).returning();
    return created;
  }

  async getSurveyResponses(): Promise<SurveyResponse[]> {
    return db.select().from(surveyResponses).orderBy(desc(surveyResponses.submittedAt));
  }

  async createExternalSurveyResponse(response: InsertExternalSurvey): Promise<ExternalSurveyResponse> {
    const [created] = await db.insert(externalSurveyResponses).values(response).returning();
    return created;
  }

  async getExternalSurveyResponses(): Promise<ExternalSurveyResponse[]> {
    return db.select().from(externalSurveyResponses).orderBy(desc(externalSurveyResponses.submittedAt));
  }

  async getDatasets(): Promise<DashboardDataset[]> {
    return db.select().from(dashboardDatasets).orderBy(desc(dashboardDatasets.uploadedAt));
  }

  async getDataset(id: number): Promise<DashboardDataset | undefined> {
    const [dataset] = await db.select().from(dashboardDatasets).where(eq(dashboardDatasets.id, id));
    return dataset;
  }

  async createDataset(dataset: InsertDataset): Promise<DashboardDataset> {
    const [created] = await db.insert(dashboardDatasets).values(dataset).returning();
    return created;
  }

  async deleteDataset(id: number): Promise<boolean> {
    const result = await db.delete(dashboardDatasets).where(eq(dashboardDatasets.id, id)).returning();
    return result.length > 0;
  }

  async getChatMessages(sessionId: string): Promise<DashboardChatMessage[]> {
    return db.select().from(dashboardChatMessages).where(eq(dashboardChatMessages.sessionId, sessionId)).orderBy(dashboardChatMessages.createdAt);
  }

  async createChatMessage(msg: InsertChatMessage): Promise<DashboardChatMessage> {
    const [created] = await db.insert(dashboardChatMessages).values(msg).returning();
    return created;
  }

  async clearChatSession(sessionId: string): Promise<void> {
    await db.delete(dashboardChatMessages).where(eq(dashboardChatMessages.sessionId, sessionId));
  }

  async getAiCache(cacheType: string, dataHash: string): Promise<DashboardAiCache | undefined> {
    const [cached] = await db.select().from(dashboardAiCache)
      .where(and(eq(dashboardAiCache.cacheType, cacheType), eq(dashboardAiCache.dataHash, dataHash)))
      .orderBy(desc(dashboardAiCache.createdAt))
      .limit(1);
    return cached;
  }

  async setAiCache(cacheType: string, dataHash: string, result: string): Promise<DashboardAiCache> {
    await db.delete(dashboardAiCache)
      .where(and(eq(dashboardAiCache.cacheType, cacheType), eq(dashboardAiCache.dataHash, dataHash)));
    const [created] = await db.insert(dashboardAiCache)
      .values({ cacheType, dataHash, result })
      .returning();
    return created;
  }
}

export const storage = new DatabaseStorage();

export async function seedInitialData() {
  const existingArticles = await db.select().from(newsArticles);
  if (existingArticles.length === 0) {
    console.log("Seeding initial news articles...");
    await db.insert(newsArticles).values([
      {
        title: "SLCPD Investigates Traffic Incident in Downtown District",
        category: "Traffic Alert",
        summary: "Officers responded to reports of a multi-vehicle collision near 400 South. Traffic is being diverted while investigation continues.",
        content: "The Salt Lake City Police Department responded to a multi-vehicle collision near 400 South and Main Street in downtown Salt Lake City. Officers arrived on scene and are currently directing traffic while the investigation continues. Motorists are advised to use alternate routes.",
        imageUrl: "/assets/news-traffic.png",
        featured: false,
      },
      {
        title: "Chief Redd Addresses Public Safety Concerns",
        category: "Press Release",
        summary: "In a press briefing today, Chief Redd outlined new strategies for downtown patrol and community engagement efforts.",
        content: "Salt Lake City Police Chief Mike Redd addressed public safety concerns at a press briefing today. Chief Redd outlined new strategies for increasing downtown patrol presence and strengthening community engagement programs across all precincts.",
        imageUrl: "/assets/news-press.png",
        featured: true,
      },
      {
        title: "Officer Recognition: Service Beyond the Call",
        category: "Community",
        summary: "Sgt. Martinez was honored today for his exceptional handling of a crisis situation last month, demonstrating the department's core values.",
        content: "In a ceremony held at department headquarters, Sergeant Carlos Martinez was honored for his exceptional handling of a crisis situation last month. His quick thinking and compassionate response demonstrated the department's core values of Service, Empathy, Respect, Valor, and Excellence.",
        imageUrl: "/assets/news-award.png",
        featured: false,
      },
    ]);
  }

  const existingAlerts = await db.select().from(alerts);
  if (existingAlerts.length === 0) {
    console.log("Seeding initial alerts...");
    await db.insert(alerts).values([
      {
        message: "Road closures expected near downtown for Temple Square Open House preparations.",
        type: "warning",
        linkText: "View Details",
        linkUrl: "/news",
        active: true,
      },
    ]);
  }
}
