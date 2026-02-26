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
| `/survey-export` | SurveyExport | Password-protected download page for formatted survey text files (EN/ES) |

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

### Shared Code

The `shared/` directory contains code used by both frontend and backend — primarily the database schema and TypeScript types. Insert schemas are generated via `drizzle-zod` for request validation on the server and can be used for form validation on the client.

### Development vs Production

- **Development**: Vite dev server runs as middleware on the Express server with HMR. Start with `npm run dev`.
- **Production**: Client is built to static files via Vite, server is bundled via esbuild to `dist/index.cjs`. Start with `npm run start`.

## External Dependencies

- **PostgreSQL** — Primary database, connected via `DATABASE_URL` environment variable. Uses `pg` (node-postgres) driver with `connect-pg-simple` for session storage capability.
- **Google Fonts** — Open Sans and Lora loaded via CDN in `client/index.html`
- **Replit Plugins** — `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, and `@replit/vite-plugin-dev-banner` for development experience on Replit (conditionally loaded)