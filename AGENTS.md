# AGENTS.md — Canonical Project Instructions for Subbiah Interiors

This file is the **single source of truth** for all AI coding assistants, project agents, and contributors working in the `subbiah-interiors` monorepo.

## 1. Monorepo Layout
- `frontend/` — React + Vite + TypeScript + Tailwind CSS public site and Admin Dashboard (never `apps/web/`).
- `backend/` — Java 21 LTS + Spring Boot 3 modular monolith REST API.
- `packages/design-system/` — Three-colour design tokens, Tailwind preset, typography, and shared UI conventions.
- `packages/schemas/` — Shared validation/domain reference schemas.
- `packages/api-contracts/` — Exported OpenAPI 3 specification from Springdoc.
- `infrastructure/` — Dockerfiles, Docker Compose, PostgreSQL, Redis, and deployment configs.
- `tests/` — Playwright end-to-end tests and integration test suites.
- `agents/` — Role-specific agent definitions (`architect.md`, `frontend.md`, `backend.md`, `database.md`, `security.md`, `testing.md`, `devops.md`, `code-reviewer.md`).
- `skills/` — Project-specific `SKILL.md` guides and `skills/README.md`.
- `docs/` — Company information, requirements, architecture, database ER, API, security, testing, and deployment docs.

## 2. Non-Negotiable Brand & Design Rules
- **Three-Colour Palette Only:**
  - Midnight Navy: `#14213D` (primary brand, text, navigation, primary buttons)
  - Warm Ivory: `#F5F0E8` (backgrounds, surfaces)
  - Champagne Gold: `#C6A477` (premium accents, highlights, active indicators)
- No additional brand accent colours. Use tonal/opacity variations only when needed.
- **Navbar:** Transparent over the homepage hero, transitioning to solid Warm Ivory with Midnight Navy text on scroll; solid Warm Ivory on all other public pages.
- **Mobile Taskbar:** Fixed bottom navigation bar visible **only** on mobile/small screens, hidden on desktop (`md:hidden`).

## 3. Domain & Company Integrity
- Use verified company details from `docs/company/company-information.md`.
- Never fabricate awards, history, contact details, or customer testimonials.
- Service divisions: **Interior Design Services** (`INTERIOR`) and **Furniture Services** (`FURNITURE`), both manageable via Admin Dashboard.

## 4. Security & Role Rules
- Exactly **one** authenticated role: `ADMIN`. No public admin registration, no customer/employee roles.
- Admin login requires **Password + TOTP MFA** (Google/Microsoft Authenticator compatible) before issuing authenticated admin tokens.
- Never expose JPA entities directly; always use DTOs + Jakarta Bean Validation on backend and Zod on frontend.
- Never commit `.env`, JWT keys, DB passwords, or MFA secrets.

## 5. Verification & Quality Gates
- Frontend: `npm run typecheck:frontend`, `npm run lint:frontend`, `npm run test:frontend`, `npm run build:frontend`.
- Backend: `./mvnw test`, `./mvnw package`.
- E2E: Playwright tests in `tests/e2e/`.
- Never claim tests passed unless actually executed and observed passing.
