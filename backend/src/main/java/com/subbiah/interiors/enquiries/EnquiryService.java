package com.subbiah.interiors.enquiries;

import com.subbiah.interiors.enquiries.EnquiryDtos.*;
import com.subbiah.interiors.exception.ApiException;
import com.subbiah.interiors.security.RateLimitService;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class EnquiryService {

    private final EnquiryRepository enquiryRepository;
    private final EnquiryNoteRepository noteRepository;
    private final RateLimitService rateLimitService;

    public EnquiryService(
        EnquiryRepository enquiryRepository,
        EnquiryNoteRepository noteRepository,
        RateLimitService rateLimitService
    ) {
        this.enquiryRepository = enquiryRepository;
        this.noteRepository = noteRepository;
        this.rateLimitService = rateLimitService;
    }

    public CreateEnquiryResponse submit(CreateEnquiryRequest req, String clientIp) {
        rateLimitService.checkLimit("enquiry:" + clientIp, 10, Duration.ofMinutes(10));

        EnquiryEntity entity = new EnquiryEntity();
        entity.setFullName(req.fullName().trim());
        entity.setPhone(req.phone().trim());
        entity.setEmail(req.email().trim().toLowerCase());
        entity.setPropertyType(req.propertyType().trim());
        entity.setServiceDivision(req.serviceDivision());
        entity.setServiceRequirement(req.serviceRequirement().trim());
        entity.setLocation(req.location().trim());
        entity.setBudgetRange(req.budgetRange().trim());
        entity.setMessage(req.message().trim());
        entity.setStatus("NEW");
        enquiryRepository.save(entity);

        return new CreateEnquiryResponse(entity.getId(), "Enquiry submitted successfully");
    }

    public Page<EnquiryDto> list(String status, Pageable pageable) {
        Page<EnquiryEntity> page = (status != null && !status.isBlank())
            ? enquiryRepository.findByStatusOrderByCreatedAtDesc(status.toUpperCase(), pageable)
            : enquiryRepository.findAllByOrderByCreatedAtDesc(pageable);
        return page.map(this::toDto);
    }

    public EnquiryDto updateStatus(String id, String status) {
        EnquiryEntity entity = enquiryRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Enquiry not found"));
        entity.setStatus(status);
        entity.setUpdatedAt(Instant.now());
        return toDto(enquiryRepository.save(entity));
    }

    public EnquiryNoteDto addNote(String id, String note, String createdBy) {
        if (!enquiryRepository.existsById(id)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Enquiry not found");
        }
        EnquiryNoteEntity entity = new EnquiryNoteEntity();
        entity.setEnquiryId(id);
        entity.setNote(note.trim());
        entity.setCreatedBy(createdBy);
        EnquiryNoteEntity saved = noteRepository.save(entity);
        return new EnquiryNoteDto(saved.getId(), saved.getNote(), saved.getCreatedBy(), saved.getCreatedAt());
    }

    private EnquiryDto toDto(EnquiryEntity e) {
        List<EnquiryNoteDto> notes = noteRepository.findByEnquiryIdOrderByCreatedAtDesc(e.getId())
            .stream()
            .map(n -> new EnquiryNoteDto(n.getId(), n.getNote(), n.getCreatedBy(), n.getCreatedAt()))
            .toList();
        return new EnquiryDto(
            e.getId(), e.getFullName(), e.getPhone(), e.getEmail(), e.getPropertyType(),
            e.getServiceDivision(), e.getServiceRequirement(), e.getLocation(),
            e.getBudgetRange(), e.getMessage(), e.getStatus(), notes, e.getCreatedAt()
        );
    }
}
