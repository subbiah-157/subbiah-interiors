package com.subbiah.interiors.categories;

import java.time.Instant;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Document(collection = "service_categories")
@CompoundIndex(name = "idx_categories_division", def = "{'division': 1, 'published': 1, 'display_order': 1}")
public class ServiceCategoryEntity {
    @Id
    private String id;

    private String division; // INTERIOR or FURNITURE

    private String name;

    @Indexed(unique = true)
    private String slug;

    @Field("display_order")
    private int displayOrder;

    private boolean published = true;

    @Field("created_at")
    private Instant createdAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getDivision() { return division; }
    public void setDivision(String division) { this.division = division; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
    public boolean isPublished() { return published; }
    public void setPublished(boolean published) { this.published = published; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
