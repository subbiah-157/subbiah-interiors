package com.subbiah.interiors.enquiries;

import java.time.Instant;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Document(collection = "enquiries")
@CompoundIndex(name = "idx_enquiries_status_created", def = "{'status': 1, 'created_at': -1}")
public class EnquiryEntity {
    @Id
    private String id;

    @Field("full_name")
    private String fullName;

    private String phone;

    private String email;

    @Field("property_type")
    private String propertyType;

    @Field("service_division")
    private String serviceDivision;

    @Field("service_requirement")
    private String serviceRequirement;

    private String location;

    @Field("budget_range")
    private String budgetRange;

    private String message;

    private String status = "NEW";

    @Field("created_at")
    private Instant createdAt = Instant.now();

    @Field("updated_at")
    private Instant updatedAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPropertyType() { return propertyType; }
    public void setPropertyType(String propertyType) { this.propertyType = propertyType; }
    public String getServiceDivision() { return serviceDivision; }
    public void setServiceDivision(String serviceDivision) { this.serviceDivision = serviceDivision; }
    public String getServiceRequirement() { return serviceRequirement; }
    public void setServiceRequirement(String serviceRequirement) { this.serviceRequirement = serviceRequirement; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getBudgetRange() { return budgetRange; }
    public void setBudgetRange(String budgetRange) { this.budgetRange = budgetRange; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
