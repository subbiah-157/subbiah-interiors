package com.subbiah.interiors.projects;

import jakarta.validation.constraints.NotBlank;
import java.time.Instant;
import java.util.List;

public final class ProjectDtos {
    private ProjectDtos() {}

    public record ProjectImageDto(
        String id,
        String imageUrl,
        String caption,
        int displayOrder
    ) {}

    public record ProjectDto(
        String id,
        String title,
        String slug,
        String category,
        String location,
        String summary,
        String description,
        String coverImageUrl,
        String beforeImageUrl,
        String afterImageUrl,
        boolean featured,
        boolean published,
        List<ProjectImageDto> images,
        Instant createdAt
    ) {}

    public record UpsertProjectRequest(
        @NotBlank String title,
        @NotBlank String slug,
        @NotBlank String category,
        String location,
        @NotBlank String summary,
        @NotBlank String description,
        String coverImageUrl,
        String beforeImageUrl,
        String afterImageUrl,
        boolean featured,
        boolean published
    ) {}

    public record AddProjectImageRequest(
        @NotBlank String imageUrl,
        String caption,
        int displayOrder
    ) {}
}
