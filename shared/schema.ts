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
});

export const insertStrategyNoteSchema = createInsertSchema(strategyNotes).omit({
  id: true,
  createdAt: true,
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
  improvement: text("improvement").notNull(),
  trainingNeeds: text("training_needs").array().notNull(),
  specialtySquadRating: text("specialty_squad_rating").notNull(),
  civilianization: text("civilianization"),
  systemCoordination: text("system_coordination"),
  diversifiedResponse: text("diversified_response"),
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
  neighborhood: text("neighborhood").notNull(),
  safetyRating: text("safety_rating").notNull(),
  safetyImproved: text("safety_improved").notNull(),
  responsivenessRating: text("responsiveness_rating").notNull(),
  staffingAdequacy: text("staffing_adequacy").notNull(),
  effectivenessAreas: text("effectiveness_areas").array().notNull(),
  topCrimeProblems: text("top_crime_problems").array().notNull(),
  topPriorities: text("top_priorities").array().notNull(),
  betterPrepared: text("better_prepared").notNull(),
  additionalFeedback: text("additional_feedback"),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertExternalSurveySchema = createInsertSchema(externalSurveyResponses).omit({
  id: true,
  submittedAt: true,
});
export type InsertExternalSurvey = z.infer<typeof insertExternalSurveySchema>;
export type ExternalSurveyResponse = typeof externalSurveyResponses.$inferSelect;

export const businessSurveyResponses = pgTable("business_survey_responses", {
  id: serial("id").primaryKey(),
  businessType: text("business_type").notNull(),
  neighborhood: text("neighborhood").notNull(),
  businessSize: text("business_size").notNull(),
  yearsInBusiness: text("years_in_business").notNull(),
  safetyRating: text("safety_rating").notNull(),
  crimeImpact: text("crime_impact").notNull(),
  crimeTypes: text("crime_types").array().notNull(),
  responsivenessRating: text("responsiveness_rating").notNull(),
  policeVisibilityRating: text("police_visibility_rating").notNull(),
  effectivenessAreas: text("effectiveness_areas").array().notNull(),
  topPriorities: text("top_priorities").array().notNull(),
  additionalNeeds: text("additional_needs"),
  additionalFeedback: text("additional_feedback"),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertBusinessSurveySchema = createInsertSchema(businessSurveyResponses).omit({
  id: true,
  submittedAt: true,
});
export type InsertBusinessSurvey = z.infer<typeof insertBusinessSurveySchema>;
export type BusinessSurveyResponse = typeof businessSurveyResponses.$inferSelect;

export const partnerSurveyResponses = pgTable("partner_survey_responses", {
  id: serial("id").primaryKey(),
  partnerType: text("partner_type").notNull(),
  organizationName: text("organization_name"),
  roleTitle: text("role_title"),
  coordinationRating: text("coordination_rating").notNull(),
  communicationRating: text("communication_rating").notNull(),
  reportQualityRating: text("report_quality_rating"),
  multiAgencyRating: text("multi_agency_rating"),
  communicationGaps: text("communication_gaps").array(),
  effectivenessAreas: text("effectiveness_areas").array().notNull(),
  challengeAreas: text("challenge_areas").array().notNull(),
  topPriorities: text("top_priorities").array().notNull(),
  trainingNeeds: text("training_needs").array(),
  collaborationFeedback: text("collaboration_feedback"),
  additionalFeedback: text("additional_feedback"),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertPartnerSurveySchema = createInsertSchema(partnerSurveyResponses).omit({
  id: true,
  submittedAt: true,
});
export type InsertPartnerSurvey = z.infer<typeof insertPartnerSurveySchema>;
export type PartnerSurveyResponse = typeof partnerSurveyResponses.$inferSelect;
