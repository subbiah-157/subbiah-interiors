package com.subbiah.interiors.enquiries;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface EnquiryRepository extends MongoRepository<EnquiryEntity, String> {
    Page<EnquiryEntity> findByStatusOrderByCreatedAtDesc(String status, Pageable pageable);
    Page<EnquiryEntity> findAllByOrderByCreatedAtDesc(Pageable pageable);
    long countByStatus(String status);
}
