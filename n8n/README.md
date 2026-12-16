# n8n — SiteGen workflows

| File | n8n workflow | n8n ID | Status |
|---|---|---|---|
| `workflows/sitegen-workflow-a-site-generation.json` | SiteGen — Workflow A — Site Generation | `mDURATwyIAXVBDnc` | active, 75 nodes |
| `workflows/ai-gateway-key-rotation.json` | AI Gateway — Key Rotation | `o64MmOLua4luLUEs` | active, 35 nodes |
| — | Workflow B — Section Edit | — | not built yet |
| — | Workflow C — Publish | — | not built yet |

## How Workflow A calls the agents

Every agent is a pair of Code nodes around one Execute Workflow node:

```
Build <Agent> Request  →  <Agent> (AI)  [Execute Workflow → AI Gateway]  →  Parse <Agent>
```

The Gateway receives `{ openrouter_body, model_hints }` and returns
`{ choices: [{ message: { content } }], usage: { total_tokens }, provider_used }`.

AI call points: Structure Planner, Brand Identity, SEO Keywords, Media Curator, Copy Strategist, SEO Metadata,
Frontend Artisan A, Frontend Artisan B, Creative Director, QA Sentinel, Frontend Artisan Revision, Full-Stack Lead.

## AI Gateway — actual fallback order

The trigger enters at Gemini, so the real order is:

1. Gemini (`gemini-2.0-flash`) — keys 1 → 4
2. Mistral (`mistral-large-latest`, overridable via `model_hints.mistral_model`) — keys 1 → 10
3. Groq (`llama-3.3-70b-versatile`, overridable via `model_hints.groq_model`) — keys 1 → 4
4. OpenRouter (model from `openrouter_body`) — keys 1 → 6
5. `ALL_PROVIDERS_EXHAUSTED` error

> Note: the sticky notes inside n8n still describe the order as OpenRouter → Groq → Mistral → Gemini.
> The wiring above is what actually runs.

## Credentials to create in n8n (values never go in git)

| Credential name | Type | Used by |
|---|---|---|
| OpenRouter Key 1 … 6 | Bearer Auth | Gateway |
| Groq Key 1 … 4 | Bearer Auth | Gateway |
| Mistral Key 1 … 10 | Bearer Auth | Gateway |
| Gemini Key 1 … 4 | Header Auth (`x-goog-api-key`) | Gateway |
| Supabase Service Role | Header Auth | Workflow A (Supabase REST) |
| Unsplash API | Header Auth | Workflow A (media search) |

After importing a workflow into a new n8n instance, re-attach each node to the credential with the same name.

## Supabase

Workflow A writes to the REST API of the SiteGen Supabase project (`site_versions`, upsert on `task_id`)
plus a generation event log and failure rows.
