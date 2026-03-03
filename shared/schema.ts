import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const newsArticles = pgTable("news_articles", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  summary: text("summary").notNull(),
  content: text("content"),
  imageUrl: text("image_url"),
  publishedAt: timestamp("published_at").defaultNow().notNull(),
  featured: boolean("featured").default(false),
});

export const insertNewsArticleSchema = createInsertSchema(newsArticles).omit({
  id: true,
  publishedAt: true,
});
export type InsertNewsArticle = z.infer<typeof insertNewsArticleSchema>;
export type NewsArticle = typeof newsArticles.$inferSelect;

export const alerts = pgTable("alerts", {
  id: serial("id").primaryKey(),
  message: text("message").notNull(),
  type: text("type").notNull().default("info"),
  linkText: text("link_text"),
  linkUrl: text("link_url"),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAlertSchema = createInsertSchema(alerts).omit({
  id: true,
  createdAt: true,
});
export type InsertAlert = z.infer<typeof insertAlertSchema>;
export type Alert = typeof alerts.$inferSelect;

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertContactSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  submittedAt: true,
});
export type InsertContact = z.infer<typeof insertContactSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

export const strategyNotes = pgTable("strategy_notes", {
  id: serial("id").primaryKey(),
  sectionId: text("section_id").notNull(),
  authorName: text("author_name").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  implemented: boolean("implemented").default(false),
  implementedAt: timestamp("implemented_at"),
  implementationNote: text("implementation_note"),
});

export const insertStrategyNoteSchema = createInsertSchema(strategyNotes).omit({
  id: true,
  createdAt: true,
  implemented: true,
  implementedAt: true,
});
export type InsertStrategyNote = z.infer<typeof insertStrategyNoteSchema>;
export type StrategyNote = typeof strategyNotes.$inferSelect;

export const surveyResponses = pgTable("survey_responses", {
  id: serial("id").primaryKey(),
  roleType: text("role_type").notNull(),
  division: text("division").notNull(),
  yearsOfService: text("years_of_service").notNull(),
  moraleRating: text("morale_rating").notNull(),
  retention: text("retention").notNull(),
  improvement: text("improvement"),
  trainingNeeds: text("training_needs").array().notNull(),
  specialtySquadRating: text("specialty_squad_rating").notNull(),
  civilianization: text("civilianization"),
  systemCoordination: text("system_coordination"),
  reverseCoordination: text("reverse_coordination"),
  diversifiedResponse: text("diversified_response"),
  leadershipEffectiveness: text("leadership_effectiveness"),
  policySupport: text("policy_support"),
  toolsAdequacy: text("tools_adequacy"),
  decisionHesitancy: text("decision_hesitancy"),
  workarounds: text("workarounds"),
  policyGaps: text("policy_gaps"),
  fiveYearStruggles: text("five_year_struggles"),
  futureCapabilities: text("future_capabilities"),
  resourceReallocation: text("resource_reallocation"),
  unrealisticExpectations: text("unrealistic_expectations"),
  unproductiveActivities: text("unproductive_activities"),
  uncomfortableConversations: text("uncomfortable_conversations"),
  investmentsInPeople: text("investments_in_people").array().notNull(),
  topPriorities: text("top_priorities").array().notNull(),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertSurveyResponseSchema = createInsertSchema(surveyResponses).omit({
  id: true,
  submittedAt: true,
});
export type InsertSurveyResponse = z.infer<typeof insertSurveyResponseSchema>;
export type SurveyResponse = typeof surveyResponses.$inferSelect;

export const externalSurveyResponses = pgTable("external_survey_responses", {
  id: serial("id").primaryKey(),
  respondentType: text("respondent_type").notNull(),
  neighborhood: text("neighborhood"),
  safetyRating: text("safety_rating"),
  safetyImproved: text("safety_improved"),
  responsivenessRating: text("responsiveness_rating"),
  staffingAdequacy: text("staffing_adequacy"),
  effectivenessAreas: text("effectiveness_areas").array(),
  topCrimeProblems: text("top_crime_problems").array(),
  topPriorities: text("top_priorities").array(),
  betterPrepared: text("better_prepared"),
  additionalFeedback: text("additional_feedback"),
  businessType: text("business_type"),
  businessSize: text("business_size"),
  yearsInBusiness: text("years_in_business"),
  crimeImpact: text("crime_impact"),
  crimeTypes: text("crime_types").array(),
  policeVisibilityRating: text("police_visibility_rating"),
  additionalNeeds: text("additional_needs"),
  partnerType: text("partner_type"),
  organizationName: text("organization_name"),
  roleTitle: text("role_title"),
  coordinationRating: text("coordination_rating"),
  communicationRating: text("communication_rating"),
  reportQualityRating: text("report_quality_rating"),
  multiAgencyRating: text("multi_agency_rating"),
  communicationGaps: text("communication_gaps").array(),
  challengeAreas: text("challenge_areas").array(),
  trainingNeeds: text("training_needs").array(),
  collaborationFeedback: text("collaboration_feedback"),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertExternalSurveySchema = createInsertSchema(externalSurveyResponses).omit({
  id: true,
  submittedAt: true,
});
export type InsertExternalSurvey = z.infer<typeof insertExternalSurveySchema>;
export type ExternalSurveyResponse = typeof externalSurveyResponses.$inferSelect;

export const dashboardDatasets = pgTable("dashboard_datasets", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  data: text("data").notNull(),
  sourceFile: text("source_file"),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const insertDatasetSchema = createInsertSchema(dashboardDatasets).omit({
  id: true,
  uploadedAt: true,
});
export type InsertDataset = z.infer<typeof insertDatasetSchema>;
export type DashboardDataset = typeof dashboardDatasets.$inferSelect;

export const dashboardAiCache = pgTable("dashboard_ai_cache", {
  id: serial("id").primaryKey(),
  cacheType: text("cache_type").notNull(),
  dataHash: text("data_hash").notNull(),
  result: text("result").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type DashboardAiCache = typeof dashboardAiCache.$inferSelect;

export const dashboardChatMessages = pgTable("dashboard_chat_messages", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  role: text("role").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertChatMessageSchema = createInsertSchema(dashboardChatMessages).omit({
  id: true,
  createdAt: true,
});
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type DashboardChatMessage = typeof dashboardChatMessages.$inferSelect;
