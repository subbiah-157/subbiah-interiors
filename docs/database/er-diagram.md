# MongoDB Atlas Architecture & Document Schema — Subbiah Interiors

Subbiah Interiors uses **MongoDB Atlas** with **Spring Data MongoDB** (`spring-boot-starter-data-mongodb`).
All documents use MongoDB `ObjectId`-backed `_id` identifiers, explicit `@Document` models, and DTOs at the API boundary.

## 1. Document Relationship Diagram

```mermaid
erDiagram
    admins ||--o| admin_mfa : "admin_id"
    admins ||--o{ admin_recovery_codes : "admin_id"
    admins ||--o{ refresh_tokens : "admin_id"
    service_categories ||--o{ services : "category_id"
    projects ||--o{ project_images : "project_id"
    enquiries ||--o{ enquiry_notes : "enquiry_id"

    admins {
        objectId _id PK
        string email UK
        string password_hash
        string full_name
        boolean active
        date created_at
        date updated_at
    }
    admin_mfa {
        objectId _id PK
        string admin_id UK
        string encrypted_secret
        boolean enabled
        date verified_at
        date created_at
    }
    admin_recovery_codes {
        objectId _id PK
        string admin_id
        string code_hash
        boolean used
        date used_at
        date created_at
    }
    refresh_tokens {
        objectId _id PK
        string admin_id
        string token_hash UK
        date expires_at "TTL 0s"
        boolean revoked
        date created_at
    }
    service_categories {
        objectId _id PK
        string division
        string name
        string slug UK
        int display_order
        boolean published
        date created_at
    }
    services {
        objectId _id PK
        string category_id
        string division
        string title
        string slug UK
        string short_description
        string full_description
        string hero_image_url
        boolean featured
        boolean published
        int display_order
        date created_at
        date updated_at
    }
    projects {
        objectId _id PK
        string title
        string slug UK
        string category
        string location
        string summary
        string description
        string cover_image_url
        string before_image_url
        string after_image_url
        boolean featured
        boolean published
        date created_at
        date updated_at
    }
    project_images {
        objectId _id PK
        string project_id
        string image_url
        string caption
        int display_order
    }
    enquiries {
        objectId _id PK
        string full_name
        string phone
        string email
        string property_type
        string service_division
        string service_requirement
        string location
        string budget_range
        string message
        string status
        date created_at
        date updated_at
    }
    enquiry_notes {
        objectId _id PK
        string enquiry_id
        string note
        string created_by
        date created_at
    }
    testimonials {
        objectId _id PK
        string client_name
        string project_type
        string quote
        int rating
        boolean published
        date created_at
    }
    media_assets {
        objectId _id PK
        string public_id UK
        string url
        string folder
        string alt_text
        string resource_type
        date created_at
    }
    website_content {
        objectId _id PK
        string content_key UK
        string section
        string title
        string body
        string media_url
        date updated_at
    }
    website_settings {
        objectId _id PK
        string setting_key UK
        string setting_value
        string description
        date updated_at
    }
```

## 2. Index Strategy

| Collection | Index Definition | Purpose |
| --- | --- | --- |
| `admins` | `{ email: 1 }` (unique) | Fast case-normalized admin login lookup |
| `admin_mfa` | `{ admin_id: 1 }` (unique) | 1:1 MFA record lookup per admin |
| `admin_recovery_codes` | `{ admin_id: 1, used: 1 }` | Fetch unused recovery codes without collection scan |
| `refresh_tokens` | `{ token_hash: 1 }` (unique), `{ admin_id: 1 }`, `{ expires_at: 1 }` (TTL `0s`) | Token rotation lookup + automatic expiry cleanup |
| `service_categories` | `{ slug: 1 }` (unique), `{ division: 1, published: 1, display_order: 1 }` | Public category filtering and ordering |
| `services` | `{ slug: 1 }` (unique), `{ division: 1, published: 1, display_order: 1 }`, `{ category_id: 1 }` | Division catalog queries and slug detail lookup |
| `projects` | `{ slug: 1 }` (unique), `{ published: 1, category: 1, created_at: -1 }` | Portfolio filtering sorted by newest first |
| `project_images` | `{ project_id: 1, display_order: 1 }` | Ordered project gallery retrieval |
| `enquiries` | `{ status: 1, created_at: -1 }` | Admin enquiry inbox filtering & pagination |
| `enquiry_notes` | `{ enquiry_id: 1, created_at: -1 }` | Chronological admin notes per enquiry |
| `testimonials` | `{ published: 1, created_at: -1 }` | Published client testimonials |
| `media_assets` | `{ public_id: 1 }` (unique), `{ created_at: -1 }` | Cloudinary asset deduplication and listing |
| `website_content` | `{ content_key: 1 }` (unique) | CMS content block lookup |
| `website_settings` | `{ setting_key: 1 }` (unique) | Company settings lookup |

## 3. MongoDB Atlas Setup & Environment Configuration

1. Create a MongoDB Atlas cluster (M0/M10+) and dedicated databases for `subbiah_interiors` (production) and `subbiah_interiors_dev` (development).
2. Create a least-privilege database user (`readWrite` on the application database) and restrict Network Access IP allowlists.
3. Configure `.env` (never commit `.env` to Git; see `.env.example` for placeholders):
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
   MONGODB_DATABASE=subbiah_interiors
   ```
4. TLS is enforced automatically by `mongodb+srv://`.

## 4. Migrations, Initialization & Backups

- **Runtime Idempotent Seeding**: `MongoMigrationRunner` tracks applied migration IDs in `_migrations` and never overwrites existing production records.
- **Standalone Initialization**: Run `mongosh "<MONGODB_URI>" backend/scripts/mongo-init.js` to pre-create collections and indexes.
- **Backup & Restoration**:
  - Enable MongoDB Atlas Continuous Cloud Backup / Scheduled Snapshots in Atlas Console.
  - Manual logical backup: `mongodump --uri="<MONGODB_URI>" --out=./backup-$(date +%F)`
  - Restore: `mongorestore --uri="<MONGODB_URI>" ./backup-YYYY-MM-DD`

## 5. Performance & Security Recommendations

- Media binaries are stored in **Cloudinary**; MongoDB stores only URLs and metadata.
- Use Spring Data `Pageable` for `enquiries` and large admin listings.
- Keep `spring.data.mongodb.auto-index-creation: true` for dev/staging, and pre-build indexes via `mongo-init.js` before high-traffic production deployments.
- Note on Skills: `performance-optimization` is present in `skills/`; dedicated `database-mongodb`, `database-mongodb-atlas`, and `spring-data-mongodb` skill files are not present in `skills/`, so this architecture follows Spring Data MongoDB and MongoDB Atlas best practices directly.
