package com.subbiah.interiors.projects;

import com.subbiah.interiors.exception.ApiException;
import com.subbiah.interiors.projects.ProjectDtos.*;
import java.time.Instant;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final ProjectImageRepository imageRepository;

    public ProjectService(ProjectRepository projectRepository, ProjectImageRepository imageRepository) {
        this.projectRepository = projectRepository;
        this.imageRepository = imageRepository;
    }

    public List<ProjectDto> listPublished(String category) {
        List<ProjectEntity> list = (category != null && !category.isBlank())
            ? projectRepository.findByPublishedTrueAndCategoryIgnoreCaseOrderByCreatedAtDesc(category)
            : projectRepository.findByPublishedTrueOrderByCreatedAtDesc();
        return list.stream().map(this::toDto).toList();
    }

    public ProjectDto getPublishedBySlug(String slug) {
        ProjectEntity entity = projectRepository.findBySlugAndPublishedTrue(slug)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found"));
        return toDto(entity);
    }

    public List<ProjectDto> listAll() {
        return projectRepository.findAll().stream().map(this::toDto).toList();
    }

    public ProjectDto create(UpsertProjectRequest req) {
        ProjectEntity entity = new ProjectEntity();
        apply(entity, req);
        return toDto(projectRepository.save(entity));
    }

    public ProjectDto update(String id, UpsertProjectRequest req) {
        ProjectEntity entity = projectRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found"));
        apply(entity, req);
        entity.setUpdatedAt(Instant.now());
        return toDto(projectRepository.save(entity));
    }

    public void delete(String id) {
        if (!projectRepository.existsById(id)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Project not found");
        }
        projectRepository.deleteById(id);
    }

    public ProjectImageDto addImage(String projectId, AddProjectImageRequest req) {
        if (!projectRepository.existsById(projectId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Project not found");
        }
        ProjectImageEntity img = new ProjectImageEntity();
        img.setProjectId(projectId);
        img.setImageUrl(req.imageUrl());
        img.setCaption(req.caption());
        img.setDisplayOrder(req.displayOrder());
        ProjectImageEntity saved = imageRepository.save(img);
        return new ProjectImageDto(saved.getId(), saved.getImageUrl(), saved.getCaption(), saved.getDisplayOrder());
    }

    public void deleteImage(String imageId) {
        imageRepository.deleteById(imageId);
    }

    private void apply(ProjectEntity entity, UpsertProjectRequest req) {
        entity.setTitle(req.title());
        entity.setSlug(req.slug());
        entity.setCategory(req.category());
        entity.setLocation(req.location());
        entity.setSummary(req.summary());
        entity.setDescription(req.description());
        entity.setCoverImageUrl(req.coverImageUrl());
        entity.setBeforeImageUrl(req.beforeImageUrl());
        entity.setAfterImageUrl(req.afterImageUrl());
        entity.setFeatured(req.featured());
        entity.setPublished(req.published());
    }

    private ProjectDto toDto(ProjectEntity e) {
        List<ProjectImageDto> images = imageRepository.findByProjectIdOrderByDisplayOrderAsc(e.getId())
            .stream()
            .map(i -> new ProjectImageDto(i.getId(), i.getImageUrl(), i.getCaption(), i.getDisplayOrder()))
            .toList();
        return new ProjectDto(
            e.getId(), e.getTitle(), e.getSlug(), e.getCategory(), e.getLocation(),
            e.getSummary(), e.getDescription(), e.getCoverImageUrl(),
            e.getBeforeImageUrl(), e.getAfterImageUrl(),
            e.isFeatured(), e.isPublished(), images, e.getCreatedAt()
        );
    }
}
