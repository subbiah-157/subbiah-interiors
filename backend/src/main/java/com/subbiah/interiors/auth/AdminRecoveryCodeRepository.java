package com.subbiah.interiors.auth;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface AdminRecoveryCodeRepository extends MongoRepository<AdminRecoveryCodeEntity, String> {
    List<AdminRecoveryCodeEntity> findByAdminIdAndUsedFalse(String adminId);
    void deleteByAdminId(String adminId);
}
