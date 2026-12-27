package com.subbiah.interiors.testimonials;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface TestimonialRepository extends MongoRepository<TestimonialEntity, String> {
    List<TestimonialEntity> findByPublishedTrueOrderByCreatedAtDesc();
}
