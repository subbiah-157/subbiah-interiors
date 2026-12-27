package com.subbiah.interiors.enquiries;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.util.List;

public final class EnquiryDtos {
    private EnquiryDtos() {}

    public record CreateEnquiryRequest(
        @NotBlank @Size(min = 2, max = 150) String fullName,
        @NotBlank @Size(min = 8, max = 40) String phone,
        @NotBlank @Email String email,
        @NotBlank String propertyType,
        @NotBlank @Pattern(regexp = "INTERIOR|FURNITURE") String serviceDivision,
        @NotBlank String serviceRequirement,
        @NotBlank String location,
        @NotBlank String budgetRange,
        @NotBlank @Size(min = 10, max = 2000) String message
    ) {}

    public record CreateEnquiryResponse(String id, String message) {}

    public record EnquiryNoteDto(String id, String note, String createdBy, Instant createdAt) {}

    public record EnquiryDto(
        String id,
        String fullName,
        String phone,
        String email,
        String propertyType,
        String serviceDivision,
        String serviceRequirement,
        String location,
        String budgetRange,
        String message,
        String status,
        List<EnquiryNoteDto> notes,
        Instant createdAt
    ) {}

    public record UpdateStatusRequest(
        @NotBlank @Pattern(regexp = "NEW|CONTACTED|IN_PROGRESS|QUOTED|CLOSED") String status
    ) {}

    public record AddNoteRequest(@NotBlank @Size(min = 2, max = 1000) String note) {}
}
