# Pios — Digital Twin AI (Production Blueprint)

Pios is a production-focused Next.js 14 app that acts as a user's communication and meeting proxy.

## Stack
- **Frontend:** Next.js 14 App Router + Tailwind CSS (dark glassmorphism)
- **Auth:** NextAuth.js with Google + Microsoft OAuth2 scopes
- **Backend/Data:** Supabase (PostgreSQL)
- **AI Engine:** model-agnostic layer (`lib/ai.js`) for GPT-4o or Gemini 1.5 Pro
- **Automation:** meeting proxy endpoint built to trigger n8n / Playwright bots

## Modules Implemented
1. **Personality Engine**
   - `/personality` UI collects writing sample + temperature + HITL mode
   - `POST /api/personality` persists profile in Supabase
   - `POST /api/personality/calibration` accepts 1-5 ratings + feedback and recommends updated temperature/system prompt
2. **Email Proxy**
   - `POST /api/email` categorizes mail (`Urgent`, `Informational`, `Spam`)
   - drafts replies in configured tone
   - auto-sends low-stakes acknowledgement when enabled
3. **Meeting Proxy**
   - `POST /api/meeting` checks `piosToAttend`
   - routes automation via n8n webhook or Playwright bot target
   - generates transcript summary plus structured outcomes (action items, decisions, deadlines)
4. **Security / Privacy**
   - `lib/encryption.js` provides AES-256-GCM encryption for token at-rest protection
   - Human-in-the-loop represented as explicit profile toggle

## Architecture Pillars
| Pillar | Responsibility | Key Technology |
|---|---|---|
| Auth & Scopes | Permission to read/send emails and view calendars | OAuth2 via NextAuth (Google/Microsoft) |
| Context Window | Keep communication style and context consistent | Supabase + RAG hooks in `lib/ai.js` |
| Action Layer | Execute sends/joins/summaries | API routes + webhooks/cron/automation bots |

## Environment Variables
```bash
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
TOKEN_ENCRYPTION_KEY=
AI_MODEL=gpt-4o
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
AUTH_MICROSOFT_ENTRA_ID_ID=
AUTH_MICROSOFT_ENTRA_ID_SECRET=
N8N_WEBHOOK_URL=
AUTH_SECRET=
```

## Run
```bash
npm install
npm run dev
```
