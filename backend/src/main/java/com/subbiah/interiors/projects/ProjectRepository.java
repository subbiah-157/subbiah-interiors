package com.subbiah.interiors.projects;

import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProjectRepository extends MongoRepository<ProjectEntity, String> {
    List<ProjectEntity> findByPublishedTrueOrderByCreatedAtDesc();
    List<ProjectEntity> findByPublishedTrueAndCategoryIgnoreCaseOrderByCreatedAtDesc(String category);
    Optional<ProjectEntity> findBySlugAndPublishedTrue(String slug);
}
