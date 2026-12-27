package com.subbiah.interiors.auth;

import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface AdminMfaRepository extends MongoRepository<AdminMfaEntity, String> {
    Optional<AdminMfaEntity> findByAdminId(String adminId);
}
