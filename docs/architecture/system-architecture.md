# System Architecture — Subbiah Interiors

## 1. High-Level Architecture

Subbiah Interiors is structured as a single-repository **modular monolith** with a decoupled React + TypeScript SPA frontend and a Java 21 + Spring Boot 3 REST API backend.

```
[ React + Vite + TS (Vercel) ]
          |  HTTPS / JSON (Fetch API)
          v
[ Spring Boot 3 Modular Monolith (Railway) ]
   ├── Public API (/api/v1/public/**)
   ├── Admin Auth + TOTP MFA (/api/v1/auth/**)
   └── Admin Management API (/api/v1/admin/**) [Role: ADMIN]
          |                    |                 |
          v                    v                 v
  [ PostgreSQL (Neon) ]   [ Redis ]      [ Cloudinary ]
     (Flyway DDL)       (Rate-Limit/Cache)  (Media CDN)
```

## 2. Backend Module Boundaries
- `auth` & `security`: Password verification (BCrypt), short-lived MFA challenge token, TOTP verification, QR enrollment, hashed recovery codes, JWT access token + rotating refresh token.
- `admin`: Profile, MFA management, dashboard summary metrics.
- `projects`: Portfolio projects, before/after metadata, gallery images (`project_images`).
- `services` & `categories`: Unified service catalog partitioned by `division` (`INTERIOR` | `FURNITURE`) with publish toggle.
- `enquiries`: Public enquiry/quote/consultation submissions + admin status tracking & internal notes (`enquiry_notes`).
- `testimonials`: Admin-curated verified testimonials.
- `content` & `settings`: Editable `website_content` blocks and `website_settings` key-value configuration.
- `media`: Cloudinary signed upload / asset metadata registry (`media_assets`).
