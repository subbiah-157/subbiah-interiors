package com.subbiah.interiors.services;

import com.subbiah.interiors.categories.ServiceCategoryEntity;
import com.subbiah.interiors.categories.ServiceCategoryRepository;
import com.subbiah.interiors.exception.ApiException;
import com.subbiah.interiors.services.ServiceDtos.*;
import java.time.Instant;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class CatalogService {

    private final ServiceRepository serviceRepository;
    private final ServiceCategoryRepository categoryRepository;

    public CatalogService(ServiceRepository serviceRepository, ServiceCategoryRepository categoryRepository) {
        this.serviceRepository = serviceRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<ServiceDto> listPublishedServices(String division) {
        List<ServiceEntity> list = (division != null && !division.isBlank())
            ? serviceRepository.findByDivisionAndPublishedTrueOrderByDisplayOrderAsc(division.toUpperCase())
            : serviceRepository.findByPublishedTrueOrderByDisplayOrderAsc();
        return list.stream().map(this::toDto).toList();
    }

    public ServiceDto getPublishedBySlug(String slug) {
        return serviceRepository.findBySlugAndPublishedTrue(slug)
            .map(this::toDto)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Service not found"));
    }

    public List<ServiceDto> listAllServices(String division) {
        List<ServiceEntity> list = (division != null && !division.isBlank())
            ? serviceRepository.findByDivisionOrderByDisplayOrderAsc(division.toUpperCase())
            : serviceRepository.findAll();
        return list.stream().map(this::toDto).toList();
    }

    public ServiceDto createService(UpsertServiceRequest req) {
        ServiceEntity entity = new ServiceEntity();
        apply(entity, req);
        return toDto(serviceRepository.save(entity));
    }

    public ServiceDto updateService(String id, UpsertServiceRequest req) {
        ServiceEntity entity = serviceRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Service not found"));
        apply(entity, req);
        entity.setUpdatedAt(Instant.now());
        return toDto(serviceRepository.save(entity));
    }

    public void deleteService(String id) {
        if (!serviceRepository.existsById(id)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Service not found");
        }
        serviceRepository.deleteById(id);
    }

    public List<CategoryDto> listCategories(boolean onlyPublished) {
        List<ServiceCategoryEntity> list = onlyPublished
            ? categoryRepository.findByPublishedTrueOrderByDisplayOrderAsc()
            : categoryRepository.findAllByOrderByDisplayOrderAsc();
        return list.stream().map(this::toCatDto).toList();
    }

    public CategoryDto createCategory(UpsertCategoryRequest req) {
        ServiceCategoryEntity entity = new ServiceCategoryEntity();
        entity.setDivision(req.division());
        entity.setName(req.name());
        entity.setSlug(req.slug());
        entity.setDisplayOrder(req.displayOrder());
        entity.setPublished(req.published());
        return toCatDto(categoryRepository.save(entity));
    }

    public CategoryDto updateCategory(String id, UpsertCategoryRequest req) {
        ServiceCategoryEntity entity = categoryRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Category not found"));
        entity.setDivision(req.division());
        entity.setName(req.name());
        entity.setSlug(req.slug());
        entity.setDisplayOrder(req.displayOrder());
        entity.setPublished(req.published());
        return toCatDto(categoryRepository.save(entity));
    }

    public void deleteCategory(String id) {
        categoryRepository.deleteById(id);
    }

    private void apply(ServiceEntity entity, UpsertServiceRequest req) {
        entity.setCategoryId(req.categoryId());
        entity.setDivision(req.division());
        entity.setTitle(req.title());
        entity.setSlug(req.slug());
        entity.setShortDescription(req.shortDescription());
        entity.setFullDescription(req.fullDescription());
        entity.setHeroImageUrl(req.heroImageUrl());
        entity.setFeatured(req.featured());
        entity.setPublished(req.published());
        entity.setDisplayOrder(req.displayOrder());
    }

    private ServiceDto toDto(ServiceEntity e) {
        return new ServiceDto(
            e.getId(), e.getCategoryId(), e.getDivision(), e.getTitle(), e.getSlug(),
            e.getShortDescription(), e.getFullDescription(), e.getHeroImageUrl(),
            e.isFeatured(), e.isPublished(), e.getDisplayOrder()
        );
    }

    private CategoryDto toCatDto(ServiceCategoryEntity e) {
        return new CategoryDto(e.getId(), e.getDivision(), e.getName(), e.getSlug(), e.getDisplayOrder(), e.isPublished());
    }
}
