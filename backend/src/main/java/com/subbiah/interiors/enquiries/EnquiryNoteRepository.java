package com.subbiah.interiors.enquiries;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface EnquiryNoteRepository extends MongoRepository<EnquiryNoteEntity, String> {
    List<EnquiryNoteEntity> findByEnquiryIdOrderByCreatedAtDesc(String enquiryId);
}
