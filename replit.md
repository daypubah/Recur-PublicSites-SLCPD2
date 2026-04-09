# SLCPD Website

## Overview

This project is a full-stack web application for the Salt Lake City Police Department (SLCPD), serving as a public-facing portal. It features news articles, community alerts, contact forms, and information on department services and values. The site also includes secure, password-protected sections for internal strategic planning, employee/community surveys, and a leadership dashboard with advanced data analytics and AI insights. The overarching goal is to enhance transparency, community engagement, and internal operational efficiency for the SLCPD.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

-   **Framework**: React with TypeScript, bundled by Vite.
-   **Routing**: Wouter.
-   **State/Data Fetching**: TanStack React Query.
-   **Styling**: Tailwind CSS v4 with CSS variables for theming.
-   **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives.
-   **Fonts**: Open Sans (body) and Lora (headings) from Google Fonts, per Salt Lake City Abridged Style Guide Winter 2025.
-   **Custom Colors**: Official Sego Lily palette (`slc-blue`, `slc-navy`, `slc-gold`) defined in Tailwind theme.
-   **Key Pages**: Home, About, Services, Community, Transparency, Crime Statistics, Contact, Careers, Newsroom, Internal Affairs, and several password-protected pages including Strategy, Strategy Teams (team-level drill-down with per-topic feedback), various Surveys, Dashboard, and Shift Analysis.

### Backend

-   **Framework**: Express 5 on Node.js, written in TypeScript.
-   **API Pattern**: RESTful JSON API under `/api/*` prefix.
-   **Build**: Custom `script/build.ts` using esbuild for server and Vite for client.
-   **Core Files**: `server/index.ts` (App setup), `server/routes.ts` (API routes), `server/storage.ts` (Data access layer), `server/db.ts` (Database connection).

### Database

-   **Database**: PostgreSQL.
-   **ORM**: Drizzle ORM with `drizzle-zod`.
-   **Schema**: `shared/schema.ts` for shared types and validation.
-   **Migrations**: Drizzle Kit.
-   **Key Tables**: `news_articles`, `alerts`, `contact_submissions`, `strategy_notes`, `survey_responses`, `external_survey_responses`, `dashboard_datasets`, `dashboard_chat_messages`.

### Shared Code

The `shared/` directory contains TypeScript types and Drizzle schemas used by both frontend and backend for consistency and validation.

### Development vs Production

-   **Development**: Vite dev server integrated as middleware with Express, supporting HMR.
-   **Production**: Client built to static files, server bundled to `dist/index.cjs`.

## External Dependencies

-   **PostgreSQL**: Primary database.
-   **Google Fonts**: Used for custom typography.
-   **OpenAI**: GPT-4o powers dashboard AI insights, strategic analysis, and interactive chat functionality.
-   **Recharts**: React charting library for dashboard visualizations.
-   **xlsx**: Used for parsing survey data from Excel files.
-   **Replit Plugins**: Specific Vite plugins for an enhanced development experience on Replit (e.g., error modal, cartographer, dev banner).