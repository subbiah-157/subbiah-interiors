// Standalone MongoDB Initialization Script for Subbiah Interiors
// Run with: mongosh "<MONGODB_URI>" backend/scripts/mongo-init.js

const dbName = process.env.MONGODB_DATABASE || "subbiah_interiors";
const appDb = db.getSiblingDB(dbName);

const collections = [
  "admins",
  "admin_mfa",
  "admin_recovery_codes",
  "refresh_tokens",
  "service_categories",
  "services",
  "projects",
  "project_images",
  "enquiries",
  "enquiry_notes",
  "testimonials",
  "media_assets",
  "website_content",
  "website_settings",
  "_migrations"
];

collections.forEach((name) => {
  if (!appDb.getCollectionNames().includes(name)) {
    appDb.createCollection(name);
    print("Created collection: " + name);
  }
});

// Ensure critical unique & compound indexes
appDb.admins.createIndex({ email: 1 }, { unique: true });
appDb.admin_mfa.createIndex({ admin_id: 1 }, { unique: true });
appDb.admin_recovery_codes.createIndex({ admin_id: 1, used: 1 }, { name: "idx_recovery_admin_unused" });
appDb.refresh_tokens.createIndex({ token_hash: 1 }, { unique: true });
appDb.refresh_tokens.createIndex({ admin_id: 1 });
appDb.refresh_tokens.createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 });

appDb.service_categories.createIndex({ slug: 1 }, { unique: true });
appDb.service_categories.createIndex({ division: 1, published: 1, display_order: 1 }, { name: "idx_categories_division" });

appDb.services.createIndex({ slug: 1 }, { unique: true });
appDb.services.createIndex({ division: 1, published: 1, display_order: 1 }, { name: "idx_services_division_pub" });
appDb.services.createIndex({ category_id: 1 });

appDb.projects.createIndex({ slug: 1 }, { unique: true });
appDb.projects.createIndex({ published: 1, category: 1, created_at: -1 }, { name: "idx_projects_pub_cat" });
appDb.project_images.createIndex({ project_id: 1, display_order: 1 }, { name: "idx_project_images_proj" });

appDb.enquiries.createIndex({ status: 1, created_at: -1 }, { name: "idx_enquiries_status_created" });
appDb.enquiry_notes.createIndex({ enquiry_id: 1, created_at: -1 }, { name: "idx_enquiry_notes_enquiry" });

appDb.testimonials.createIndex({ published: 1, created_at: -1 }, { name: "idx_testimonials_pub_created" });
appDb.media_assets.createIndex({ public_id: 1 }, { unique: true });
appDb.media_assets.createIndex({ created_at: -1 });
appDb.website_content.createIndex({ content_key: 1 }, { unique: true });
appDb.website_settings.createIndex({ setting_key: 1 }, { unique: true });

print("MongoDB initialization and index creation complete for database: " + dbName);
