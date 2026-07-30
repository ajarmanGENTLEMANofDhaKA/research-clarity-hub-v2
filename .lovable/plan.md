# AI Research Paper Assistant

A full AI SaaS for analyzing research papers: upload a PDF, get structured metadata, summaries, keywords, citations, and a grounded chat about the paper.

## Decisions I made for you

- **AI + processing**: runs on Lovable Cloud (built-in database, auth, storage, and server-side AI). Your spec named n8n Cloud + a separate Gemini key; that requires external accounts and nothing would work until those workflows were live. I'll route every AI call through a single service layer (`src/lib/ai/*`) so it can be repointed to n8n webhooks later without touching any UI.
- **Framework**: this project runs on TanStack Start (React + TypeScript + Vite + Tailwind + shadcn/ui + TanStack Query + Framer Motion + Lucide). Same React stack, TanStack Router instead of React Router.
- **Auth**: email/password (with verification, forgot/reset) plus Google sign-in.
- **Build order**: staged, so you can review working software early instead of one giant drop.

## Brand

Taken from your logo: primary `#0F5ED7`, deep navy `#082A66`, accent `#14B8D4`, sky `#3B82F6`, background `#F8FAFC`, surface white, secondary surface `#EEF5FF`, plus success/warning/error. Inter, 12px radius, soft shadows, light glassmorphism, full light/dark mode. The uploaded logo becomes the app mark in the navbar, sidebar, auth pages, and favicon.

## Stage 1 — Foundation, brand, auth

- Design tokens in `src/styles.css` (all colors as semantic tokens, dark mode variants), Inter loaded via the root head, theme toggle.
- Shared shell: marketing navbar + footer, app sidebar + topbar, profile menu, toasts, loaders, modals.
- Database: `profiles`, `papers`, `analyses`, `summaries`, `citations`, `keywords`, `chat_messages` — every table RLS-scoped to `auth.uid()`, with grants. Private storage bucket for PDFs with owner-only policies and signed URLs.
- Auth pages: register, login, forgot password, reset password, email verification, Google sign-in, protected route group, session-aware header.

## Stage 2 — Upload and AI analysis

- Upload page: drag & drop + file browse, PDF-only validation, size limit, progress, stored to private storage, `papers` row created.
- Server-side pipeline: extract PDF text → single structured AI extraction returning title, authors, abstract, keywords, DOI, year, journal/conference, objective, methodology, dataset, model, algorithms, results, conclusion, limitations, future work → persisted to `analyses`.
- Analysis page: metadata header, sectioned analysis cards, interactive keyword chips grouped by type, inline PDF preview, download original, delete paper.
- Summaries: short, detailed, bullet, key insights — generated and cached in `summaries`.

## Stage 3 — Chat, citations, history, dashboard, marketing

- Ask AI: chat grounded strictly in the extracted paper text, refuses when the paper doesn't answer, markdown rendering, streamed-feel UI, full conversation persisted and replayed as context, suggested starter questions.
- Citations: APA, IEEE, MLA, Chicago from stored metadata; format switcher, copy button, download.
- History: searchable, paginated list of past uploads and analyses, open or delete.
- Dashboard: total papers, total analyses, recent uploads, recent questions, quick upload, activity overview.
- Profile: name, avatar, email, password change, account settings.
- Marketing home: hero ("Understand Research Papers in Minutes with AI"), feature cards, benefits, how it works, product screenshots, testimonials, FAQ, footer. Plus About and a branded 404.

## Technical notes

- Routes: `/`, `/about`, `/auth` (login/register), `/forgot-password`, `/reset-password`, and a protected group for `/dashboard`, `/upload`, `/papers/$id`, `/papers/$id/chat`, `/papers/$id/citation`, `/history`, `/profile`. Each public route gets its own SEO head metadata.
- Data access via TanStack Query with route-loader priming; AI and PDF work in server functions only — no keys in the browser.
- AI calls go through `src/lib/ai/client.ts` with typed request/response contracts, so swapping the transport to n8n webhooks is a one-file change.
- Zod validation on every form and every server-function input; signed URLs for all PDF access.
- Not implemented now (architecture left open): OCR, voice, paper comparison, exports, recommendations, teams, billing, plagiarism.
