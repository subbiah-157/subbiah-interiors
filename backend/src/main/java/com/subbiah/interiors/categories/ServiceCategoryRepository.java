package com.subbiah.interiors.categories;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ServiceCategoryRepository extends MongoRepository<ServiceCategoryEntity, String> {
    List<ServiceCategoryEntity> findByPublishedTrueOrderByDisplayOrderAsc();
    List<ServiceCategoryEntity> findByDivisionAndPublishedTrueOrderByDisplayOrderAsc(String division);
    List<ServiceCategoryEntity> findAllByOrderByDisplayOrderAsc();
}
