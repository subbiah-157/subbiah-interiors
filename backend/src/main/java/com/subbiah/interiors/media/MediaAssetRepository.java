package com.subbiah.interiors.media;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface MediaAssetRepository extends MongoRepository<MediaAssetEntity, String> {
    List<MediaAssetEntity> findAllByOrderByCreatedAtDesc();
}
