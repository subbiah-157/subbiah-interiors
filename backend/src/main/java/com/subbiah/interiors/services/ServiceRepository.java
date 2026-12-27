package com.subbiah.interiors.services;

import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ServiceRepository extends MongoRepository<ServiceEntity, String> {
    List<ServiceEntity> findByPublishedTrueOrderByDisplayOrderAsc();
    List<ServiceEntity> findByDivisionAndPublishedTrueOrderByDisplayOrderAsc(String division);
    List<ServiceEntity> findByDivisionOrderByDisplayOrderAsc(String division);
    Optional<ServiceEntity> findBySlugAndPublishedTrue(String slug);
}
