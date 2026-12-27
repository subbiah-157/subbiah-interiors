package com.subbiah.interiors.config;

import com.subbiah.interiors.categories.ServiceCategoryEntity;
import com.subbiah.interiors.categories.ServiceCategoryRepository;
import com.subbiah.interiors.content.WebsiteContentEntity;
import com.subbiah.interiors.content.WebsiteContentRepository;
import com.subbiah.interiors.projects.ProjectEntity;
import com.subbiah.interiors.projects.ProjectImageEntity;
import com.subbiah.interiors.projects.ProjectImageRepository;
import com.subbiah.interiors.projects.ProjectRepository;
import com.subbiah.interiors.services.ServiceEntity;
import com.subbiah.interiors.services.ServiceRepository;
import com.subbiah.interiors.settings.WebsiteSettingEntity;
import com.subbiah.interiors.settings.WebsiteSettingRepository;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.bson.Document;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Component;

/**
 * Version-controlled, idempotent MongoDB data migration runner.
 * Tracks executed migrations in the `_migrations` collection and never
 * overwrites existing production records.
 */
@Component
@Order(1)
public class MongoMigrationRunner implements CommandLineRunner {

    private static final String MIGRATIONS_COLLECTION = "_migrations";

    private final MongoTemplate mongoTemplate;
    private final WebsiteSettingRepository settingRepository;
    private final WebsiteContentRepository contentRepository;
    private final ServiceCategoryRepository categoryRepository;
    private final ServiceRepository serviceRepository;
    private final ProjectRepository projectRepository;
    private final ProjectImageRepository projectImageRepository;

    public MongoMigrationRunner(
        MongoTemplate mongoTemplate,
        WebsiteSettingRepository settingRepository,
        WebsiteContentRepository contentRepository,
        ServiceCategoryRepository categoryRepository,
        ServiceRepository serviceRepository,
        ProjectRepository projectRepository,
        ProjectImageRepository projectImageRepository
    ) {
        this.mongoTemplate = mongoTemplate;
        this.settingRepository = settingRepository;
        this.contentRepository = contentRepository;
        this.categoryRepository = categoryRepository;
        this.serviceRepository = serviceRepository;
        this.projectRepository = projectRepository;
        this.projectImageRepository = projectImageRepository;
    }

    @Override
    public void run(String... args) {
        runOnce("001_seed_settings_and_content", this::seedSettingsAndContent);
        runOnce("002_seed_categories_and_services", this::seedCategoriesAndServices);
        runOnce("003_seed_projects_and_images", this::seedProjectsAndImages);
    }

    private void runOnce(String migrationId, Runnable migration) {
        Query query = Query.query(Criteria.where("_id").is(migrationId));
        if (mongoTemplate.exists(query, MIGRATIONS_COLLECTION)) {
            return;
        }
        migration.run();
        Document record = new Document("_id", migrationId)
            .append("applied_at", Instant.now())
            .append("status", "APPLIED");
        mongoTemplate.save(record, MIGRATIONS_COLLECTION);
    }

    private void seedSettingsAndContent() {
        List<String[]> settings = List.of(
            new String[]{"company.name", "Subbiah Interiors", "Primary brand name"},
            new String[]{"company.founder", "A.S. Murugan", "Verified founder name"},
            new String[]{"company.phone", "+91 9442323108", "Verified phone number"},
            new String[]{"company.email", "subbiahfurniture2005@gmail.com", "Verified email address"},
            new String[]{"company.address", "Nazareth Road, Jay Mahal Opposite, Meignanapuram, Thoothukudi - 628210", "Verified showroom address"},
            new String[]{"company.hours", "Monday - Saturday: 09:00 AM - 10:00 PM", "Verified opening hours"},
            new String[]{"company.instagram", "https://www.instagram.com/subbiah_furniture?igsh=NHR6eWZ1NGcwNGth", "Verified Instagram URL"}
        );
        for (String[] s : settings) {
            if (settingRepository.findBySettingKey(s[0]).isEmpty()) {
                WebsiteSettingEntity entity = new WebsiteSettingEntity();
                entity.setSettingKey(s[0]);
                entity.setSettingValue(s[1]);
                entity.setDescription(s[2]);
                settingRepository.save(entity);
            }
        }

        List<String[]> contents = List.of(
            new String[]{"home.hero", "HOME", "Spaces Designed Around Your Lifestyle.", "Thoughtfully designed interiors and furniture solutions that bring together comfort, functionality and craftsmanship.", "/assets/interiors/hero-living-room.jpg"},
            new String[]{"about.founder", "ABOUT", "A.S. Murugan — Founder", "He is the founder of Subbiah Furniture, with over 35 years of experience in the wooden furniture industry. He is passionate about creating high-quality, handcrafted furniture that brings beauty and comfort to homes and offices.", "/assets/company/founder.jpg"},
            new String[]{"about.vision", "ABOUT", "Our Vision (Editable Placeholder)", "Update your company vision statement here from the Admin Dashboard.", null}
        );
        for (String[] c : contents) {
            if (contentRepository.findByContentKey(c[0]).isEmpty()) {
                WebsiteContentEntity entity = new WebsiteContentEntity();
                entity.setContentKey(c[0]);
                entity.setSection(c[1]);
                entity.setTitle(c[2]);
                entity.setBody(c[3]);
                entity.setMediaUrl(c[4]);
                contentRepository.save(entity);
            }
        }
    }

    private void seedCategoriesAndServices() {
        String catResidential = ensureCategory("INTERIOR", "Residential Interiors", "residential-interiors", 1);
        String catKitchen = ensureCategory("INTERIOR", "Kitchen & Storage", "kitchen-storage", 2);
        String catCommercial = ensureCategory("INTERIOR", "Commercial & Office", "commercial-office", 3);
        String catBespokeWood = ensureCategory("FURNITURE", "Bespoke Wood Furniture", "bespoke-wood-furniture", 4);
        String catModularOffice = ensureCategory("FURNITURE", "Modular & Office Furniture", "modular-office-furniture", 5);

        // 15 Interior Design Services
        ensureService(catResidential, "INTERIOR", "Complete Home Interior Design", "complete-home-interior-design",
            "End-to-end architectural planning, material curation, and turnkey execution for modern residences.",
            "From spatial layout to custom millwork and lighting, our turnkey home interior service harmonizes every room around how your family lives.",
            "/assets/interiors/hero-living-room.jpg", true, 1);
        ensureService(catResidential, "INTERIOR", "Living Room Interiors", "living-room-interiors",
            "Warm, inviting living spaces balancing bespoke seating, feature walls, and natural light.",
            "Designed as the social heart of the home with tailored TV units, custom sofas, acoustic paneling, and layered ambient lighting.",
            "/assets/interiors/hero-living-room.jpg", true, 2);
        ensureService(catResidential, "INTERIOR", "Bedroom Interiors", "bedroom-interiors",
            "Serene private retreats crafted with solid wood beds, integrated wardrobes, and calming palettes.",
            "Thoughtful bedroom planning combining restful proportions, concealed storage, and handcrafted timber finishes.",
            "/assets/interiors/luxury-bedroom.jpg", true, 3);
        ensureService(catKitchen, "INTERIOR", "Modular Kitchen Design", "modular-kitchen-design",
            "Ergonomic L-shaped, U-shaped, and island kitchens engineered for daily durability.",
            "Moisture-resistant carcasses, soft-close hardware, and intuitive work triangles tailored to Indian cooking workflows.",
            "/assets/interiors/modular-kitchen.jpg", true, 4);
        ensureService(catKitchen, "INTERIOR", "Wardrobe Design", "wardrobe-design",
            "Floor-to-ceiling hinged and sliding wardrobes with smart internal organizers.",
            "Custom-fitted wardrobes finished in premium laminates, veneers, or mica with dedicated shelving and dresser niches.",
            "/assets/interiors/custom-wardrobe.jpg", false, 5);
        ensureService(catResidential, "INTERIOR", "False Ceiling Design", "false-ceiling-design",
            "Layered gypsum and wooden-accent ceilings with concealed cove lighting.",
            "Clean architectural ceiling profiles that hide wiring and ductwork while elevating room proportions.",
            "/assets/interiors/hero-living-room.jpg", false, 6);
        ensureService(catResidential, "INTERIOR", "TV Unit Design", "tv-unit-design",
            "Floating consoles, fluted wood backdrops, and concealed cable management.",
            "Custom entertainment walls designed to anchor your living or family room without visual clutter.",
            "/assets/interiors/hero-living-room.jpg", false, 7);
        ensureService(catResidential, "INTERIOR", "Pooja Room Design", "pooja-room-design",
            "Sacred home sanctuaries featuring intricate teakwood doors, jaali panels, and brass accents.",
            "Rooted in our traditional teak wood craftsmanship, our pooja spaces bring calm reverence to modern floor plans.",
            "/assets/interiors/pooja-sanctuary.jpg", false, 8);
        ensureService(catResidential, "INTERIOR", "Dining Room Interiors", "dining-room-interiors",
            "Gather-ready dining environments with bespoke crockery units and statement lighting.",
            "Seamless dining zones connecting kitchen convenience with warm hospitality.",
            "/assets/interiors/dining-interior.jpg", false, 9);
        ensureService(catKitchen, "INTERIOR", "Bathroom Interiors", "bathroom-interiors",
            "Moisture-proof vanities, mirror cabinets, and clean stone-inspired surfaces.",
            "Practical vanity storage and refined fixture layouts built for humid climates.",
            "/assets/interiors/custom-wardrobe.jpg", false, 10);
        ensureService(catResidential, "INTERIOR", "Lighting Design", "lighting-design",
            "Ambient, task, and accent lighting plans that highlight textures and architecture.",
            "Warm-toned illumination strategies designed around natural daylight patterns.",
            "/assets/interiors/hero-living-room.jpg", false, 11);
        ensureService(catResidential, "INTERIOR", "Space Planning", "space-planning",
            "Intelligent circulation, zoning, and storage optimization for compact or expansive homes.",
            "Every square foot mapped for flow, ventilation, and effortless daily living.",
            "/assets/interiors/modular-kitchen.jpg", false, 12);
        ensureService(catCommercial, "INTERIOR", "Commercial Interior Design", "commercial-interior-design",
            "Showrooms, hospitality spaces, and retail interiors designed for brand presence.",
            "Durable, customer-centric commercial environments delivered on schedule.",
            "/assets/interiors/modern-office.jpg", false, 13);
        ensureService(catCommercial, "INTERIOR", "Office Interiors", "office-interiors",
            "Executive cabins, workstations, and meeting rooms engineered for focus.",
            "Ergonomic workspaces blending acoustic comfort with refined wood and glass.",
            "/assets/interiors/modern-office.jpg", false, 14);
        ensureService(catResidential, "INTERIOR", "Custom Interior Solutions", "custom-interior-solutions",
            "Bespoke architectural woodwork, partitions, and site-specific joinery.",
            "Tailored interior elements fabricated to exact site dimensions.",
            "/assets/interiors/wooden-craftsmanship.jpg", false, 15);

        // 11 Furniture Services
        ensureService(catBespokeWood, "FURNITURE", "Custom Furniture Design", "custom-furniture-design",
            "Made-to-order pieces crafted in teak, venga, and engineered woods to match your exact dimensions.",
            "Guided by over 35 years of woodworking heritage, we design and build custom furniture tailored to your room scale and finish preferences.",
            "/assets/interiors/wooden-craftsmanship.jpg", true, 1);
        ensureService(catBespokeWood, "FURNITURE", "Sofa and Seating Solutions", "sofa-and-seating-solutions",
            "Comfortable and stylish seating crafted for living rooms, lounges, and reception areas.",
            "From solid-wood accent chairs to upholstered sectional sofas, built for long-term posture support and durability.",
            "/assets/interiors/wooden-craftsmanship.jpg", true, 2);
        ensureService(catBespokeWood, "FURNITURE", "Beds and Bedroom Furniture", "beds-and-bedroom-furniture",
            "Handcrafted Venga wood and teak beds, hydraulic storage cots, and bedside tables.",
            "Built for restful sleep and generational strength, including our signature Venga wood bed designs.",
            "/assets/interiors/luxury-bedroom.jpg", true, 3);
        ensureService(catBespokeWood, "FURNITURE", "Wardrobes and Storage Furniture", "wardrobes-and-storage-furniture",
            "Spacious cupboards crafted with plywood and mica for clean, lasting organization.",
            "Precision-built cupboards, chests, and modular storage systems tailored to your household needs.",
            "/assets/interiors/custom-wardrobe.jpg", true, 4);
        ensureService(catBespokeWood, "FURNITURE", "Dining Tables and Chairs", "dining-tables-and-chairs",
            "Solid wood dining sets in 4, 6, and 8-seater configurations for family gatherings.",
            "Perfect for dining or working, crafted in any size and style with smooth hand-rubbed finishes.",
            "/assets/interiors/dining-interior.jpg", false, 5);
        ensureService(catModularOffice, "FURNITURE", "TV Units and Entertainment Units", "tv-units-and-entertainment-units",
            "Freestanding and wall-mounted media consoles with clean storage drawers.",
            "Balanced proportions and durable hardware for living room media setups.",
            "/assets/interiors/hero-living-room.jpg", false, 6);
        ensureService(catModularOffice, "FURNITURE", "Modular Furniture", "modular-furniture",
            "Flexible, factory-finished modular units designed for easy installation and expansion.",
            "Clean-lined modular cabinetry and study units built with precision.",
            "/assets/interiors/modular-kitchen.jpg", false, 7);
        ensureService(catModularOffice, "FURNITURE", "Office Furniture", "office-furniture",
            "Executive desks, conference tables, and ergonomic storage cabinets.",
            "Refined timber and laminate office furniture built for daily productivity.",
            "/assets/interiors/dining-interior.jpg", false, 8);
        ensureService(catBespokeWood, "FURNITURE", "Wooden Furniture", "wooden-furniture",
            "Traditional doors, windows, and intricate teak wood temple saparam craftsmanship.",
            "Authentic timber joinery including main doors, aesthetic windows, and heritage teak wood carvings.",
            "/assets/interiors/pooja-sanctuary.jpg", true, 9);
        ensureService(catModularOffice, "FURNITURE", "Custom Cabinets and Shelving", "custom-cabinets-and-shelving",
            "Display units, bookshelves, crockery cabinets, and utility storage.",
            "Tailored cabinetry engineered to fit alcoves, walls, and corners seamlessly.",
            "/assets/interiors/custom-wardrobe.jpg", false, 10);
        ensureService(catModularOffice, "FURNITURE", "Furniture Design and Installation", "furniture-design-and-installation",
            "Complete measurement, fabrication, delivery, and on-site fitting.",
            "End-to-end execution by our experienced carpenters and installers.",
            "/assets/interiors/modern-office.jpg", false, 11);
    }

    private void seedProjectsAndImages() {
        String p1 = ensureProject("Venga Wood Heritage Bedroom", "venga-wood-heritage-bedroom", "Bedroom & Custom Wood",
            "Thoothukudi", "Bed manufactured using premium Venga wood with matching side storage.",
            "Handcrafted Venga wood bed frame engineered for structural longevity, paired with warm natural finishes and timeless proportions.",
            "/assets/interiors/luxury-bedroom.jpg");
        String p2 = ensureProject("Modern Plywood & Mica Wardrobe", "modern-plywood-mica-wardrobe", "Wardrobe & Storage",
            "Meignanapuram", "Modern cupboard crafted with high-grade plywood and durable mica.",
            "Full-height storage cupboard designed with moisture-resistant plywood and clean mica surfacing for effortless daily organization.",
            "/assets/interiors/custom-wardrobe.jpg");
        String p3 = ensureProject("Intricate Teak Wood Temple Saparam & Doors", "teak-wood-temple-saparam-doors", "Traditional Teak Craft",
            "Thoothukudi District", "Temple saparam and main entrance doors intricately designed with teak wood.",
            "Traditional South Indian woodcarving executed in seasoned teak wood, showcasing precision joinery and enduring architectural presence.",
            "/assets/interiors/pooja-sanctuary.jpg");
        String p4 = ensureProject("Contemporary Living & Dining Suite", "contemporary-living-dining-suite", "Interior & Furniture",
            "Tirunelveli", "Bespoke living room seating and solid wood dining table installation.",
            "Complete living and dining furniture package combining ergonomic seating, a custom dining table, and cohesive interior woodwork.",
            "/assets/interiors/hero-living-room.jpg");

        Map<String, List<String[]>> imagesByProject = Map.of(
            p1, List.of(
                new String[]{"/assets/interiors/luxury-bedroom.jpg", "Venga wood bed frame", "1"},
                new String[]{"/assets/interiors/luxury-bedroom.jpg", "Bedroom finish detail", "2"}
            ),
            p2, List.of(
                new String[]{"/assets/interiors/custom-wardrobe.jpg", "Plywood and mica cupboard", "1"},
                new String[]{"/assets/interiors/modular-kitchen.jpg", "Storage detailing", "2"}
            ),
            p3, List.of(
                new String[]{"/assets/interiors/pooja-sanctuary.jpg", "Carved teak wood detail", "1"},
                new String[]{"/assets/interiors/pooja-sanctuary.jpg", "Entrance door craftsmanship", "2"}
            ),
            p4, List.of(
                new String[]{"/assets/interiors/hero-living-room.jpg", "Living space overview", "1"},
                new String[]{"/assets/interiors/dining-interior.jpg", "Custom dining table", "2"}
            )
        );

        imagesByProject.forEach((projectId, imgs) -> {
            if (projectImageRepository.findByProjectIdOrderByDisplayOrderAsc(projectId).isEmpty()) {
                for (String[] img : imgs) {
                    ProjectImageEntity entity = new ProjectImageEntity();
                    entity.setProjectId(projectId);
                    entity.setImageUrl(img[0]);
                    entity.setCaption(img[1]);
                    entity.setDisplayOrder(Integer.parseInt(img[2]));
                    projectImageRepository.save(entity);
                }
            }
        });
    }

    private String ensureCategory(String division, String name, String slug, int order) {
        return categoryRepository.findAll().stream()
            .filter(c -> slug.equals(c.getSlug()))
            .findFirst()
            .map(ServiceCategoryEntity::getId)
            .orElseGet(() -> {
                ServiceCategoryEntity cat = new ServiceCategoryEntity();
                cat.setDivision(division);
                cat.setName(name);
                cat.setSlug(slug);
                cat.setDisplayOrder(order);
                cat.setPublished(true);
                return categoryRepository.save(cat).getId();
            });
    }

    private void ensureService(
        String categoryId,
        String division,
        String title,
        String slug,
        String shortDesc,
        String fullDesc,
        String heroUrl,
        boolean featured,
        int order
    ) {
        if (serviceRepository.findBySlugAndPublishedTrue(slug).isPresent()) {
            return;
        }
        ServiceEntity svc = new ServiceEntity();
        svc.setCategoryId(categoryId);
        svc.setDivision(division);
        svc.setTitle(title);
        svc.setSlug(slug);
        svc.setShortDescription(shortDesc);
        svc.setFullDescription(fullDesc);
        svc.setHeroImageUrl(heroUrl);
        svc.setFeatured(featured);
        svc.setPublished(true);
        svc.setDisplayOrder(order);
        serviceRepository.save(svc);
    }

    private String ensureProject(
        String title,
        String slug,
        String category,
        String location,
        String summary,
        String description,
        String coverImageUrl
    ) {
        return projectRepository.findBySlugAndPublishedTrue(slug)
            .map(ProjectEntity::getId)
            .orElseGet(() -> {
                ProjectEntity p = new ProjectEntity();
                p.setTitle(title);
                p.setSlug(slug);
                p.setCategory(category);
                p.setLocation(location);
                p.setSummary(summary);
                p.setDescription(description);
                p.setCoverImageUrl(coverImageUrl);
                p.setFeatured(true);
                p.setPublished(true);
                return projectRepository.save(p).getId();
            });
    }
}
