import {
  type NewsArticle, type InsertNewsArticle, newsArticles,
  type Alert, type InsertAlert, alerts,
  type ContactSubmission, type InsertContact, contactSubmissions,
  type StrategyNote, type InsertStrategyNote, strategyNotes,
  type SurveyResponse, type InsertSurveyResponse, surveyResponses,
  type ExternalSurveyResponse, type InsertExternalSurvey, externalSurveyResponses,
  type BusinessSurveyResponse, type InsertBusinessSurvey, businessSurveyResponses,
  type PartnerSurveyResponse, type InsertPartnerSurvey, partnerSurveyResponses,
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

  createBusinessSurveyResponse(response: InsertBusinessSurvey): Promise<BusinessSurveyResponse>;
  getBusinessSurveyResponses(): Promise<BusinessSurveyResponse[]>;

  createPartnerSurveyResponse(response: InsertPartnerSurvey): Promise<PartnerSurveyResponse>;
  getPartnerSurveyResponses(): Promise<PartnerSurveyResponse[]>;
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

  async createBusinessSurveyResponse(response: InsertBusinessSurvey): Promise<BusinessSurveyResponse> {
    const [created] = await db.insert(businessSurveyResponses).values(response).returning();
    return created;
  }

  async getBusinessSurveyResponses(): Promise<BusinessSurveyResponse[]> {
    return db.select().from(businessSurveyResponses).orderBy(desc(businessSurveyResponses.submittedAt));
  }

  async createPartnerSurveyResponse(response: InsertPartnerSurvey): Promise<PartnerSurveyResponse> {
    const [created] = await db.insert(partnerSurveyResponses).values(response).returning();
    return created;
  }

  async getPartnerSurveyResponses(): Promise<PartnerSurveyResponse[]> {
    return db.select().from(partnerSurveyResponses).orderBy(desc(partnerSurveyResponses.submittedAt));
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
