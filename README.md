# PartnerFlow AI

AI-powered Creator Partnership CRM for managing creators, influencers, ambassadors, and KOL campaigns.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui-style** components (Button, Card, Badge, Input, Avatar)
- **Lucide React** icons
- Mock data (no backend required)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard — KPIs, active campaigns, activity feed, AI insights |
| `/creators` | Creator roster with platform, engagement, and deal data |
| `/campaigns` | Campaign cards with budget, ROI, and timeline |
| `/pipeline` | Kanban-style deal pipeline (outreach → paid) |
| `/analytics` | Performance metrics and platform breakdown |
| `/ai-workspace` | AI copilot chat, creator matching, smart insights |

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/       # All main app pages
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── layout/            # Sidebar, header, app shell
│   └── ui/                # Reusable UI components
└── lib/
    ├── mock-data.ts       # Sample creators, campaigns, deals
    └── utils.ts           # Helpers (cn, formatters)
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
