package com.subbiah.interiors.services;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public final class ServiceDtos {
    private ServiceDtos() {}

    public record ServiceDto(
        String id,
        String categoryId,
        String division,
        String title,
        String slug,
        String shortDescription,
        String fullDescription,
        String heroImageUrl,
        boolean featured,
        boolean published,
        int displayOrder
    ) {}

    public record UpsertServiceRequest(
        String categoryId,
        @NotBlank @Pattern(regexp = "INTERIOR|FURNITURE") String division,
        @NotBlank String title,
        @NotBlank String slug,
        @NotBlank String shortDescription,
        @NotBlank String fullDescription,
        String heroImageUrl,
        boolean featured,
        boolean published,
        int displayOrder
    ) {}

    public record CategoryDto(
        String id,
        String division,
        String name,
        String slug,
        int displayOrder,
        boolean published
    ) {}

    public record UpsertCategoryRequest(
        @NotBlank @Pattern(regexp = "INTERIOR|FURNITURE") String division,
        @NotBlank String name,
        @NotBlank String slug,
        int displayOrder,
        boolean published
    ) {}
}
