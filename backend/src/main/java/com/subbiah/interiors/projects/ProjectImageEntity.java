package com.subbiah.interiors.projects;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Document(collection = "project_images")
@CompoundIndex(name = "idx_project_images_proj", def = "{'project_id': 1, 'display_order': 1}")
public class ProjectImageEntity {
    @Id
    private String id;

    @Field("project_id")
    private String projectId;

    @Field("image_url")
    private String imageUrl;

    private String caption;

    @Field("display_order")
    private int displayOrder;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getProjectId() { return projectId; }
    public void setProjectId(String projectId) { this.projectId = projectId; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getCaption() { return caption; }
    public void setCaption(String caption) { this.caption = caption; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
}
