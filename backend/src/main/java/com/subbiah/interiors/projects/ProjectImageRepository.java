package com.subbiah.interiors.projects;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProjectImageRepository extends MongoRepository<ProjectImageEntity, String> {
    List<ProjectImageEntity> findByProjectIdOrderByDisplayOrderAsc(String projectId);
}
