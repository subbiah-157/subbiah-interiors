package com.subbiah.interiors.enquiries;

import java.time.Instant;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Document(collection = "enquiry_notes")
@CompoundIndex(name = "idx_enquiry_notes_enquiry", def = "{'enquiry_id': 1, 'created_at': -1}")
public class EnquiryNoteEntity {
    @Id
    private String id;

    @Field("enquiry_id")
    private String enquiryId;

    private String note;

    @Field("created_by")
    private String createdBy;

    @Field("created_at")
    private Instant createdAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getEnquiryId() { return enquiryId; }
    public void setEnquiryId(String enquiryId) { this.enquiryId = enquiryId; }
    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
