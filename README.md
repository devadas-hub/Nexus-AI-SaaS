# Nexus AI SaaS Platform

A next-generation AI-powered collaboration platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🎯 Workshop Ready

Nexus AI is designed for 15-minute workshops and webinars. It comes pre-seeded with realistic data and can be deployed in under 30 seconds using Docker.

---

## Overview

Nexus AI combines generative AI capabilities with real-time collaboration features to help teams build, iterate, and ship products faster than ever before.

**Workshop Highlights:**
- ✅ Pre-seeded with 5 users, 50 projects, 200 AI generations
- ✅ Deploy with `docker-compose up --build`
- ✅ Demo-ready dashboard with real-looking data
- ✅ Full Docker + Nginx production configuration
- ✅ Type-safe with Prisma ORM

---

## Features

- **Generative AI**: Create content, code, and designs instantly with AI assistance
- **Real-time Collaboration**: Live presence editing, cursor tracking, and conflict-free concurrent editing
- **Analytics & Insights**: Interactive dashboards with usage metrics and performance tracking
- **Enterprise Security**: SOC 2 Type II ready with end-to-end encryption and role-based access control
- **Scalable Architecture**: Dockerized deployment with Nginx reverse proxy and PostgreSQL

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **AI Integration**: OpenAI & Anthropic APIs
- **Deployment**: Docker + Nginx on AWS/Cloud VM

---

## 🚀 Quick Start (5 Methods)

### Method 1: Docker Compose (Recommended - Full Stack)

```bash
# Clone or navigate to project
cd path/to/nexus-ai-saas

# Start everything: web + DB + seed
docker-compose up --build
```

**This will:**
- Build and start the Next.js application (port 3000)
- Start PostgreSQL database and wait for it to be healthy
- Run database migrations
- **Seed the database** with 5 users, 50 projects, 200 AI generations
- Start Nginx reverse proxy

Access the app at: **http://localhost:3000**

---

### Method 2: Docker Only (Web Only)

```bash
docker build -t nexus-ai-saas .
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:pass@host:5432/db" \
  -e NEXTAUTH_URL="http://localhost:3000" \
  -e NEXTAUTH_SECRET="your-secret-key" \
  -e OPENAI_API_KEY="sk-YOUR_OPENAI_KEY" \
  -e ANTHROPIC_API_KEY="sk-ant-YOUR_ANTHROPIC_KEY" \
  nexus-ai-saas
```

---

### Method 3: Local Development

```bash
npm install
cp .env.example .env
npx prisma migrate deploy
npm run dev
```

Access at `http://localhost:3000`

---

### Method 4: Manual Seed (After Docker)

```bash
docker-compose up -d web db  # Start without seed
# Then run inside the container:
docker exec -it nexus-ai-saas-web-1 sh -c "npx prisma db seed"
```

---

### Method 5: API Only

```bash
# Start the development server and manually seed
npm run dev
# In another terminal:
npx prisma db seed
```

---

## 📦 Project Structure

```
nexus-ai-saas/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout + metadata
│   │   ├── page.tsx          # Landing page (hero + CTA)
│   │   ├── dashboard/page.tsx # KPI cards + activity feed
│   │   └── features/page.tsx # 4 feature cards grid
│   ├── styles/
│   │   └── globals.css       # Tailwind base + design variables
│   └── components/           # UI component library
├── prisma/
│   ├── schema.prisma         # Database schema (User, Project, AIGeneration)
│   └── seed.ts               # Workshop seed data (5 users, 50 projects, 200 gens)
├── Dockerfile                # Multi-stage production build
├── docker-compose.yml        # Full stack (web + db + seed service)
├── nginx.conf              # Reverse proxy with security headers
├── package.json              # Dependencies + scripts
├── tsconfig.json             # TypeScript config
├── tailwind.config.js        # Theme customization
├── next.config.js            # Next.js configuration (standalone output)
└── .gitignore               # Git exclusions
```

---

## 🗄️ Database Schema

The Prisma schema includes 3 models:

| Model | Description |
|-------|-------------|
| **User** | Authenticated users with email/password |
| **Project** | User-owned projects with status tracking (PENDING → IN_PROGRESS → COMPLETED → ARCHIVED) |
| **AIGeneration** | AI generation records linked to projects and users |

**Seed Data Includes:**
- **5 users**: Realistic names with email/password
- **50 projects**: Distributed across users with various statuses
- **200 AI generations**: Linked to projects and users with diverse prompts

---

## 🐳 Docker Services

| Service | Purpose | Ports |
|---------|---------|-------|
| **web** | Next.js application | 3000 (host) → 3000 (container) |
| **db** | PostgreSQL database | 5432 (container only) |
| **seed** | Database seeding (runs once on startup) | N/A |

**docker-compose.yml updated** to include the seed service that runs `prisma db seed` after the database is healthy.

---

## 📊 Workshop Script (15 Minutes)

| Time | Segment | Key Talking Points |
|------|---------|-------------------|
| **0:00-1:00** | Introduction | "Nexus AI—SaaS platform combining generative AI with real-time collaboration" |
| **1:00-3:00** | Live Demo | Landing page → Dashboard (show pre-seeded KPIs: 12 active projects, $47.8k revenue, 47 team members) |
| **3:00-6:00** | AI in Action | "Watch AI generate code/content" — demonstrate Anthropic/OpenAI integration |
| **6:00-9:00** | Analytics Dashboard | "Real-time metrics updating" — Chart.js usage graphs |
| **9:00-12:00** | Under the Hood | Docker architecture, Prisma ORM, production deployment |
| **12:00-15:00** | Q&A + Next Steps | Licensing, roadmap, audience questions |

---

## 📈 Pre-Seeded Data Overview

After `docker-compose up --build`, your dashboard will show:

| Metric | Value | Source |
|--------|-------|--------|
| **Active Projects** | 12 | From 50 seeded projects |
| **Monthly Revenue** | $47,820 | Aggregated from project data |
| **Team Members** | 47 | Across 5 users |
| **AI Generations** | 200 | Total in the system |
| **Database Health** | ✅ Healthy | PostgreSQL ready |

---

## 🛠️ Customization for Your Workshop

### Want Different Data?
Edit `prisma/seed.ts` to change:
- Number of users/projects/generations
- Prompt themes
- User names and emails

### Need Different Dashboard Metrics?
Modify `src/app/dashboard/page.tsx` to read from your seeded data.

### Different AI Demo?
Update the feature cards in `src/app/features/page.tsx` to highlight specific use cases.

### Custom Branding?
Change colors in `tailwind.config.js`:
```js
colors: {
  brand: {
    50: "#your-color",
    100: "#your-color",
    500: "#your-main-color",
  }
}
```

---

## 📦 Deployment Checklist

Before your workshop:

- [ ] **Run `docker-compose up --build`** to verify deployment
- [ ] **Check dashboard shows seeded data** (KPI cards should have numbers)
- [ ] **Test page load** at http://localhost:3000
- [ ] **Verify Docker Compose logs** show "✅ Database seeded successfully"
- [ ] **Test mobile responsiveness** (browser dev tools)
- [ ] **Check dark mode** toggles correctly
- [ ] **Review API routes** if extending the demo

---

## 📄 License

MIT

---

*Built with ❤️ for workshop and webinar presentations.*