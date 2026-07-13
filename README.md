# Frameworks AI

Frameworks AI is a voice-first real estate performance coaching platform for agents who need to practice what to say, how to say it, and how to improve every rep.

## Sprint 1 scope

This repository currently contains the first product foundation:

- Next.js + TypeScript + Tailwind frontend
- Frameworks AI marketing homepage
- Dashboard preview section
- Scenario library preview
- Voice training room preview
- Environment variable template for the planned Supabase, OpenAI Realtime, OpenAI Responses, and Stripe integrations

## Target production stack

- Frontend: Next.js + TypeScript + Tailwind + shadcn/ui-style component patterns
- Auth/DB: Supabase
- Voice: OpenAI Realtime API with `gpt-realtime-2`
- Text/session evaluation: OpenAI Responses API
- Billing: Stripe
- Hosting: Vercel
- Database hosting: Supabase

## Local development

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:3000.
