package com.subbiah.interiors.content;

import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface WebsiteContentRepository extends MongoRepository<WebsiteContentEntity, String> {
    Optional<WebsiteContentEntity> findByContentKey(String contentKey);
}
