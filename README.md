# MortarLab

Civil engineering laboratory management web application for **concrete and mortar cube casting, curing schedules, compressive strength testing, and mix-design reporting**.

**Live App:** [mortar-lab.vercel.app](https://mortar-lab.vercel.app)

## Overview

MortarLab streamlines experimental concrete & mortar research workflows — tracking batches across 9 supplementary cementitious material (SCM) mix designs combining **Rice Husk Ash (RHA)** and **Alcofine**, automatically scheduling unmoulding and curing test milestones (7-day, 28-day, and 90-day), logging specimen weights and compressive strengths, and exporting structured lab reports.

## Key Features

- **Mix Design Matrix:** Tracks Control (`0% RHA, 0% Alcofine`) and 8 RHA + Alcofine replacement combinations (`R5A5` through `R5A20`).
- **Casting & Batch Management (`/casts`, `/batch/:id`):** Create casting batches, inspect batch timelines and statistics, edit or reschedule batches (with Supabase SQL cascade function `reschedule_batch.sql`).
- **Curing & Testing Calendar (`/calendar`):** Interactive FullCalendar month view with color-coded casting, unmoulding, and compressive test events plus detail drawers.
- **Specimen Worksheets (`/specimens`):** Structured specimen grids, group views, and lab worksheets backed by TanStack Table.
- **Strength Analytics & Exports (`/reports`):** Compressive strength progression charts (`Recharts`) with one-click **PDF** (`jsPDF` + `jspdf-autotable`) and **Excel** (`xlsx`) report exports.
- **Activity Logs & Auth (`/activity`, `/login`, `/settings`):** Supabase authentication, protected routes, lab activity tracking (`004_activity_logs.sql`), and notification rules.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router v7
- **Data & Auth:** Supabase (`@supabase/supabase-js`)
- **UI & Visualization:** FullCalendar, TanStack Table, Recharts, React Hook Form, Lucide Icons, Sonner
- **Export Utilities:** `jspdf`, `jspdf-autotable`, `xlsx`, `file-saver`

## Getting Started

```bash
npm install
npm run dev
```

Create a `.env` file with your Supabase project credentials (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`) before starting the dev server.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Lint codebase with Oxlint |
| `npm run preview` | Preview the production build locally |
