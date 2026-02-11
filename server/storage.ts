import {
  type NewsArticle, type InsertNewsArticle, newsArticles,
  type Alert, type InsertAlert, alerts,
  type ContactSubmission, type InsertContact, contactSubmissions,
  type StrategyNote, type InsertStrategyNote, strategyNotes,
  type SurveyResponse, type InsertSurveyResponse, surveyResponses,
  type ExternalSurveyResponse, type InsertExternalSurvey, externalSurveyResponses,
} from "@shared/schema";
import { db } from "./db";
import { desc, eq } from "drizzle-orm";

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

  createSurveyResponse(response: InsertSurveyResponse): Promise<SurveyResponse>;
  getSurveyResponses(): Promise<SurveyResponse[]>;

  createExternalSurveyResponse(response: InsertExternalSurvey): Promise<ExternalSurveyResponse>;
  getExternalSurveyResponses(): Promise<ExternalSurveyResponse[]>;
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
}

export const storage = new DatabaseStorage();
