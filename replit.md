# SLCPD Website

## Overview

This is a website for the Salt Lake City Police Department (SLCPD). It's a full-stack web application with a React frontend and Express backend, backed by a PostgreSQL database. The site serves as a public-facing portal for the police department, featuring news articles, community alerts, contact forms, and information about department services and values.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

- **Framework**: React with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router)
- **State/Data Fetching**: TanStack React Query for server state management
- **Styling**: Tailwind CSS v4 (using `@import "tailwindcss"` syntax) with CSS variables for theming
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives — components live in `client/src/components/ui/`
- **Fonts**: Open Sans (primary/body) and Lora (secondary/serif headings), loaded from Google Fonts — per Salt Lake City Abridged Style Guide Winter 2025
- **Custom Colors**: Official Sego Lily palette — `slc-blue` (#009CD1), `slc-navy` (#005695), `slc-gold` (#F2A900) defined as custom Tailwind theme colors in `client/src/index.css`

The frontend source lives in `client/src/`. The entry point is `client/src/main.tsx`, which renders `App.tsx`. Pages are in `client/src/pages/`, and reusable layout components (Navigation, Footer, Pillars) are in `client/src/components/`.

**Pages & Routes:**
| Route | Page Component | Description |
|-------|---------------|-------------|
| `/` | Home | Landing page with hero, news, alerts, pillars |
| `/about` | About | Mission/vision/values, SERVE core values, pillars, CSR, exec team, history |
| `/services` | Services | Online reporting, GRAMA, bike registration, special needs registry, FAQ |
| `/community` | Community | Engagement programs, Community Connection Center, compliment/complaint forms |
| `/transparency` | Transparency | Open data links, internal affairs summary, news highlights |
| `/crime-statistics` | CrimeStatistics | Embedded PowerBI crime dashboard + calls for service, disclaimers |
| `/contact` | Contact | All phone/email contacts, locations, request types, contact form |
| `/careers` | Careers | Sworn/civilian careers, job descriptions, career center |
| `/news` | Newsroom | News articles from API, media contact info |
| `/internal-affairs` | InternalAffairs | IA info, complaint/compliment forms, Civilian Review Board |
| `/strategy` | Strategy | Password-protected internal strategic planning page (password: SLCPD2026) |
| `/surveyInternal` | SurveyInternal | Password-protected employee strategic survey (bilingual EN/ES) |
| `/surveyExternal` | SurveyExternal | Password-protected community citizen survey (bilingual EN/ES) |
| `/surveyBusiness` | SurveyBusiness | Password-protected business community survey (bilingual EN/ES) |
| `/survey-export` | SurveyExport | Open (no password) download page for formatted survey text files (EN/ES) |
| `/dashboard` | Dashboard | Password-protected leadership data analytics dashboard with charts, AI insights, strategic analysis, and ChatGPT-powered chat |
| `/shift-analysis` | ShiftAnalysis | Interactive 13-hour shift planning tool — configure shifts per division, see real-time staffing heatmap |

**Brand Colors (Sego Lily Palette):** Navy (#005695), Blue (#009CD1), Gold (#F2A900), Dark Teal (#174A5D)

Path aliases:
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets` → `attached_assets/`

### Backend

- **Framework**: Express 5 on Node.js, written in TypeScript
- **Dev Runner**: `tsx` for running TypeScript directly in development
- **API Pattern**: RESTful JSON API under `/api/*` prefix
- **Build**: Custom build script (`script/build.ts`) using esbuild for server and Vite for client. Production output goes to `dist/` with static files in `dist/public/`.

Key server files:
- `server/index.ts` — App setup, middleware, logging
- `server/routes.ts` — API route definitions (news, alerts, contact submissions)
- `server/storage.ts` — Data access layer with a `DatabaseStorage` class implementing `IStorage` interface
- `server/db.ts` — Database connection setup using node-postgres Pool
- `server/vite.ts` — Vite dev server middleware for development HMR
- `server/static.ts` — Static file serving for production builds

### Database

- **Database**: PostgreSQL (required, connection via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit with `drizzle-kit push` command (`npm run db:push`)

**Database Tables:**
1. `news_articles` — id, title, category, summary, content, imageUrl, publishedAt, featured
2. `alerts` — id, message, type, linkText, linkUrl, active, createdAt
3. `contact_submissions` — id, name, email, phone, subject, message, submittedAt
4. `strategy_notes` — id, sectionId, authorName, content, createdAt, implemented, implementedAt
5. `survey_responses` — id, roleType, division, yearsOfService, moraleRating, retention, improvement, trainingNeeds[], specialtySquadRating, civilianization, systemCoordination, reverseCoordination, diversifiedResponse, leadershipEffectiveness, policySupport, toolsAdequacy, decisionHesitancy, workarounds, policyGaps, fiveYearStruggles, futureCapabilities, resourceReallocation, unrealisticExpectations, unproductiveActivities, uncomfortableConversations, investmentsInPeople[], topPriorities[], submittedAt
6. `external_survey_responses` — id, respondentType, neighborhood, safetyRating, safetyImproved, responsivenessRating, staffingAdequacy, effectivenessAreas[], topCrimeProblems[], topPriorities[], betterPrepared, additionalFeedback, businessType, businessSize, yearsInBusiness, crimeImpact, crimeTypes[], policeVisibilityRating, additionalNeeds, partnerType, organizationName, roleTitle, coordinationRating, communicationRating, reportQualityRating, multiAgencyRating, communicationGaps[], challengeAreas[], trainingNeeds[], collaborationFeedback, submittedAt
7. `dashboard_datasets` — id, name, category, data (JSON string), sourceFile, uploadedAt
8. `dashboard_chat_messages` — id, sessionId, role, content, createdAt

### API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/news` | List all news articles (newest first) |
| GET | `/api/news/:id` | Get single news article |
| POST | `/api/news` | Create news article |
| GET | `/api/alerts` | Get active alerts |
| POST | `/api/alerts` | Create alert |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | List contact submissions |
| POST | `/api/survey` | Submit internal employee survey |
| GET | `/api/survey` | List internal survey responses |
| POST | `/api/survey-external` | Submit external survey (all respondent types: community, business, criminal justice, government, nonprofit) |
| GET | `/api/survey-external` | List all external survey responses |
| GET | `/api/strategy-notes` | Get strategy notes (optional sectionId filter) |
| POST | `/api/strategy-notes` | Create strategy note |
| PATCH | `/api/strategy-notes/:id/implement` | Mark a strategy note as implemented |
| POST | `/api/strategy-notes/mark-all-implemented` | Mark all unimplemented notes as implemented |
| GET | `/api/dashboard/trends?startDate=&endDate=` | Weekly time series (CFS, OnView, crimes, guns, stolen vehicles) from CSV |
| GET | `/api/dashboard/summary?startDate=&endDate=` | Summary stat totals for stat cards |
| GET | `/api/dashboard/year-comparison` | Annual totals by category for year-over-year charts |
| GET | `/api/dashboard/drugs?startDate=&endDate=` | Monthly drug seizure trends by type (weight in grams) |
| GET | `/api/dashboard/arrests?startDate=&endDate=` | Monthly arrest trends (arrestees, jail bookings, misd. citations) |
| GET | `/api/dashboard/camping?startDate=&endDate=` | Camping & panhandling charge data from CSV (with date filtering, location areas, severity breakdown) |
| GET | `/api/dashboard/insights` | AI insights from data (cached, via OpenAI) |
| GET | `/api/dashboard/strategic-analysis` | Strategic calls to action (cached, via OpenAI) |
| POST | `/api/dashboard/chat` | Send chat message to AI analyst (via OpenAI) |
| GET | `/api/dashboard/chat/:sessionId` | Get chat history for a session |
| DELETE | `/api/dashboard/chat/:sessionId` | Clear chat session history |

### Shared Code

The `shared/` directory contains code used by both frontend and backend — primarily the database schema and TypeScript types. Insert schemas are generated via `drizzle-zod` for request validation on the server and can be used for form validation on the client.

### Development vs Production

- **Development**: Vite dev server runs as middleware on the Express server with HMR. Start with `npm run dev`.
- **Production**: Client is built to static files via Vite, server is bundled via esbuild to `dist/index.cjs`. Start with `npm run start`.

## External Dependencies

- **PostgreSQL** — Primary database, connected via `DATABASE_URL` environment variable. Uses `pg` (node-postgres) driver with `connect-pg-simple` for session storage capability.
- **Google Fonts** — Open Sans and Lora loaded via CDN in `client/index.html`
- **OpenAI** — GPT-4o for dashboard AI insights, strategic analysis, and interactive chat. Connected via `OPENAI_API_KEY` environment variable. SDK: `openai` npm package.
- **Recharts** — React charting library used for dashboard data visualizations (bar, line, area charts)
- **Replit Plugins** — `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, and `@replit/vite-plugin-dev-banner` for development experience on Replit (conditionally loaded)

### Dashboard Architecture

The Leadership Dashboard (`/dashboard`) is a password-protected analytics section for police chiefs and leadership:

Key server files:
- `server/dashboardData.ts` — CSV data parser that loads two CSV files at startup: (1) `attached_assets/Weekly_Report_Data_from_2022-Present_1772570218955.csv` (~30K rows of operational data) and (2) `attached_assets/Camping_Data_from_2022-March3_2026_1772742297908.csv` (~4,600 camping/panhandling charge records). Provides aggregation functions with date range filtering: `getWeeklyTrends()`, `getYearOverYearComparison()`, `getDrugTrends()`, `getArrestTrends()`, `getSummaryStats()`, `getCampingData()`. `getAllDataAsContext()` generates text summary for AI prompts.
- `server/openai.ts` — OpenAI client with functions for chat, insights, and strategic analysis generation

Data source: CSV with ~30K rows, columns: category, type, unit, count, date, location. Categories: CAD (CFS/OnView), Index crimes (Property/Violent/Other), Guns, Stolen vehicles, Arrests (Arrestee count/Jail bookings/Misd citations), Drugs (Cocaine/Fentanyl/Heroin/Meth/Opium/Other). All Citywide, 2022-2026.

Caching: Both AI insights and strategic analysis are cached in the PostgreSQL `dashboard_ai_cache` table, keyed by MD5 hash of data context. `?refresh=true` query param forces regeneration via OpenAI. Cache keys include the date range, so different filter windows get separate caches. Cached results persist across server restarts and are shared across all users — once generated, any user viewing the same date range gets instant results without triggering OpenAI.

AI Filter Awareness: AI insights, strategic analysis, and the AI chat panel all respect the dashboard's date filter. By default they analyze all data. When the user clicks "Generate" or "Refresh" after changing the filter, the AI regenerates using only the filtered date range. The AI output explicitly states what date range it analyzed.

On-Demand AI Generation: AI insights and strategic analysis do NOT auto-load. Instead, a "Generate" button is shown. The user clicks to trigger AI generation, keeping the dashboard fast on initial load. Once generated, a "Refresh" button regenerates with the current filter.

Export: Strategic analysis can be downloaded as a markdown (.md) file via the "Download Report" button. The export includes the executive summary, all calls to action with data evidence, peer city examples, implementation steps, success metrics, and detailed reports.

Key features:
- **Filter Bar**: Date range presets (30d, 90d, 6m, YTD, 1y, All Time, Custom) that filter all charts, stats, and AI analysis
- **Overview Tab**: 8 stat cards, strategic calls to action (AI-generated, on-demand), weekly CFS/OnView trends, index crimes trends, year-over-year comparison
- **Arrests Tab**: Monthly arrest trends (arrestees, jail bookings, misd. citations) with area and stacked bar charts
- **Drugs Tab**: Monthly drug seizure trends by type (grams), Fentanyl vs Meth comparison chart
- **Camping Tab**: Camping & panhandling charge data from CSV (`Camping_Data_from_2022-March3_2026_1772742297908.csv`). Includes: stat cards (totals), charges by year, monthly trends, charges by location area (Downtown Safety Corridor, DSC Expansion, JRT Block, HRC Squad Limits, Other), charges by severity level. All charts respect date range filter.
- **AI Chat Panel**: Interactive ChatGPT-powered chat panel for asking questions about the data (filter-aware)
- **AI Insights**: 4-6 AI-generated data insights (on-demand, filter-aware)
- **Strategic Analysis**: 7 AI-generated calls to action with data evidence, peer city strategies, implementation steps, success metrics, and downloadable reports (on-demand, filter-aware)