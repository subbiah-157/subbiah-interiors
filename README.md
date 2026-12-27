# Subbiah Interiors — Full-Stack Monorepo

A complete, production-ready web application and Admin Console for **Subbiah Interiors** (evolved from **Subbiah Furniture**, Meignanapuram, Thoothukudi), built with React, TypeScript, Tailwind CSS, Motion, Java 21 LTS, Spring Boot 3, PostgreSQL, Flyway, Redis, and Cloudinary.

## Monorepo Structure

- `frontend/` — React + Vite + TypeScript + Tailwind CSS public site & Admin Dashboard
- `backend/` — Java 21 + Spring Boot 3 modular monolith REST API
- `packages/design-system/` — Centralized 3-colour brand tokens (`#14213D`, `#F5F0E8`, `#C6A477`) & Tailwind preset
- `packages/api-contracts/` — OpenAPI 3 specification directory
- `infrastructure/` — Dockerfiles, Docker Compose, Vercel & Railway deployment configs
- `tests/` — Playwright end-to-end test suite
- `agents/` & `skills/` — Antigravity agent definitions and project-specific `SKILL.md` guides
- `docs/` — Verified company info, architecture, ER diagram, and security docs

## Running Locally

### 1. Frontend
```bash
npm install
npm run dev:frontend
```
Runs at `http://localhost:5173`.

### 2. Backend (Spring Boot + PostgreSQL + Redis)
Copy `.env.example` to `.env` (or `backend/.env`), start PostgreSQL & Redis (or use Docker Compose):
```bash
npm run docker:up
# or run Spring Boot directly:
cd backend
./mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=dev
```
API runs at `http://localhost:8080`, Swagger UI at `http://localhost:8080/swagger-ui.html`.

## Running Tests
- **Frontend (Vitest + RTL):** `npm run test:frontend`
- **Backend (JUnit 5 + Spring Boot Test):** `cd backend && ./mvnw.cmd test`
- **E2E (Playwright):** `npm run test:e2e`
