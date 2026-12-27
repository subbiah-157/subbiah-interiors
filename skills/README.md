# Subbiah Interiors — Antigravity Skills Registry

## Discovery & Installation Status

1. **Built-in Antigravity Skills:** Verified available in `C:\Users\dell\.gemini\antigravity\builtin\skills\` (including `agy-customizations`, `antigravity-guide`, `generative_ui`, `run-workflow`, `plugin`).
2. **Marketplace Search:** Queried the Antigravity Marketplace catalog (`search_marketplace` for `react`, `typescript`, `spring boot`, `postgresql`, `playwright`, `docker`). No standalone third-party skill packages were returned from the catalog for these stacks.
3. **Project-Specific Skills (`skills/`):** Per Antigravity skill installation rules, project-specific `SKILL.md` files have been created and verified for every required discipline in `skills/<skill-name>/SKILL.md` and registered in `.agents/skills.json`.

## Installed Project Skills

| Skill | Directory | Covered Topics | Status |
|---|---|---|---|
| Frontend Development | `skills/frontend-development/` | React 18+, Vite, React Router, React Hook Form, Zod, Fetch API | Installed (Project) |
| TypeScript Development | `skills/typescript-development/` | Strict TypeScript, type-safe API contracts, zero `any` | Installed (Project) |
| Backend Development | `skills/backend-development/` | Modular monolith, Controller→Service→Repository, DTOs, transactions | Installed (Project) |
| Java & Spring Boot | `skills/java-springboot/` | Java 21 LTS, Spring Boot 3, Spring Web, Validation | Installed (Project) |
| Database & PostgreSQL | `skills/database-postgresql/` | PostgreSQL, Flyway migrations, JPA/Hibernate, indexing | Installed (Project) |
| Redis | `skills/redis/` | Caching, short-lived MFA challenges, rate limiting | Installed (Project) |
| Design System | `skills/design-system/` | 3-colour brand system (`#14213D`, `#F5F0E8`, `#C6A477`), Tailwind tokens | Installed (Project) |
| API Development | `skills/api-development/` | REST conventions, Springdoc OpenAPI, `packages/api-contracts/` | Installed (Project) |
| Authentication & Security | `skills/authentication-security/` | Spring Security, BCrypt, JWT, refresh rotation, CORS/CSRF | Installed (Project) |
| MFA Security | `skills/mfa-security/` | TOTP, Google/Microsoft Authenticator QR, hashed recovery codes | Installed (Project) |
| Animation & Motion | `skills/animation-motion/` | Motion (Framer Motion) hero/scroll animations, `prefers-reduced-motion` | Installed (Project) |
| Responsive Design | `skills/responsive-design/` | Mobile-first layouts, desktop sticky navbar, mobile bottom taskbar | Installed (Project) |
| Accessibility | `skills/accessibility/` | WCAG AA contrast, keyboard navigation, ARIA, focus management | Installed (Project) |
| Testing & QA | `skills/testing-qa/` | Vitest, React Testing Library, JUnit 5, Mockito, Spring Boot Test | Installed (Project) |
| Playwright E2E | `skills/playwright-e2e/` | End-to-end flows, public, admin MFA, mobile taskbar, security checks | Installed (Project) |
| DevOps & Deployment | `skills/devops-deployment/` | Docker, Docker Compose, GitHub Actions, Vercel, Railway, Neon | Installed (Project) |
| Code Review | `skills/code-review/` | Clean diff review, security checks, DTO boundaries, no duplication | Installed (Project) |
| Documentation | `skills/documentation/` | Architecture, ER diagrams, runbooks, company info integrity | Installed (Project) |
| Performance Optimization | `skills/performance-optimization/` | Lazy routes, image optimization, Cloudinary transforms, Redis TTLs | Installed (Project) |

## Verification
All `SKILL.md` files follow the Antigravity YAML frontmatter format (`name`, `description`) and are discoverable by workspace agents.
