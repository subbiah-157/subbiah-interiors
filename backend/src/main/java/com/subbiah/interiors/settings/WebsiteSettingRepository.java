package com.subbiah.interiors.settings;

import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface WebsiteSettingRepository extends MongoRepository<WebsiteSettingEntity, String> {
    Optional<WebsiteSettingEntity> findBySettingKey(String settingKey);
}
