# Teco Island — SiteGen

**SiteGen** is Teco's first product: an AI-first, bilingual (Persian / English, full RTL/LTR) website builder.
A user describes their business, a multi-agent pipeline generates a complete site, and each section can later be
regenerated or edited with a text command.

SiteGen is a **B2B product**: it is sold to companies that build professional websites for their own users.
Projects run either on Teco's own trained agents or, by agreement, on the buyer's agents.

## Stack

| Layer | Choice |
|---|---|
| Frontend | Next.js 14+ (App Router), TypeScript, Tailwind, GSAP ScrollTrigger + Lenis, Framer Motion |
| Backend | Next.js Route Handlers + Supabase (Postgres, Auth, Storage, RLS) |
| AI orchestration | n8n → `AI Gateway — Key Rotation` → OpenRouter / Groq / Mistral / Gemini |
| Deploy | Vercel + wildcard subdomain (`*.sitegen.app`) |

**Key design decision:** generation output is a `site_definition` JSON stored in `site_versions`, not raw code.
A single Next.js renderer renders every tenant site, so a section edit is a JSON update and every version is an Undo point.

## Repository layout

```
docs/                 Architecture, PRD and build plan
agents/               System prompts for each Teco agent (English, JSON I/O contracts)
n8n/                  n8n workflows (exported JSON, no secrets) + credential map
  workflows/
app/                  Next.js app (renderer, brief form, dashboard)    — to be added
supabase/migrations/  Database schema + RLS                             — to be added
```

## Generation pipeline (as built in n8n — Workflow A)

1. Webhook → Normalize Brief → validate brief (invalid → failure row in Supabase)
2. Create "generating" row in Supabase
3. Structure Planner → Brand Identity → SEO Keywords
4. Unsplash search → Media Curator
5. Copy Strategist → SEO Metadata
6. **Frontend Artisan A + B in parallel** → Creative Director picks / merges the winner
7. QA Sentinel → Ship Gate (rejected → Artisan Revision → QA again)
8. Full-Stack Lead review → Assemble Site Definition → save to `site_versions`
9. Every stage writes an event log; any failure goes to a Failure Report branch

All 12 AI calls go through the separate **AI Gateway — Key Rotation** workflow, which always returns an
OpenRouter-shaped response so the agents' Parse nodes never change.

## Status

- ✅ Architecture, PRD, agent system prompts (v2), 12-task build plan
- ✅ n8n Workflow A (75 nodes) + AI Gateway (24-key fallback chain) built in n8n
- 🔄 Moving everything into this repo
- ⏭️ Workflow B (section edit), Workflow C (publish), Next.js renderer, Supabase migrations

See [docs/architecture.md](docs/architecture.md) and [n8n/README.md](n8n/README.md).

## Secrets

No API keys or tokens are stored in this repo. All credentials live in n8n (referenced by name) or in
Vercel / Supabase environment variables. See `.env.example` once the app is added.
