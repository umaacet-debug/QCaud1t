# QC Audit System

A Quality Control Audit Management System built with React + Vite. Designed for BPO/contact centre teams to manage, score and track agent quality audits across departments.

## Features

- **Dashboard** — Live KPIs: total audits, average score, coverage, zero-score agents. Department performance bars and weekly quality trend chart.
- **Audits** — View all audits with filters by department, type (Call/Mail) and score band. Click any row to open a full audit detail modal.
- **New Audit** — Single audit form with step-by-step scoring across 10 quality parameters, or bulk upload (CSV/Excel/PDF) with Manual or AI-assisted scoring.
- **Agents** — Agent leaderboard with individual score breakdowns and parameter radar.
- **Parameters** — Visual heatmap of parameter scores across departments, with trend lines and calendar view.
- **Reports** — Department and agent-level reporting with date range filters.
- **Templates** — Configure department-specific audit templates with custom parameter weights and min/max limits.
- **User Management** — Role-based access: Admin, Audit Manager, Auditor, Agent, Manager.

## Tech Stack

- React 19
- Vite 8
- Pure inline styles (no CSS framework)

## Getting Started

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build
```

## Deployment

Deployed via Vercel. To deploy:

```bash
npm install -g vercel
vercel --prod
```

## Roles

| Role | Access |
|------|--------|
| Admin | Full access including User Mgmt and Templates |
| Audit Manager | Audits, New Audit, Reports |
| Auditor | New Audit, own audits |
| Agent | View own audit results |
| Manager | Dashboard, Reports |

## Score Bands

| Score | Band |
|-------|------|
| 90–100 | Excellent |
| 80–89 | Good |
| 70–79 | Needs Improvement |
| 0–69 | Critical |

Designed & Developed by "Uma Maheswari B"