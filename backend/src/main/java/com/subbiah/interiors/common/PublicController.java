package com.subbiah.interiors.common;

import com.subbiah.interiors.content.WebsiteContentEntity;
import com.subbiah.interiors.content.WebsiteContentRepository;
import com.subbiah.interiors.enquiries.EnquiryDtos.CreateEnquiryRequest;
import com.subbiah.interiors.enquiries.EnquiryDtos.CreateEnquiryResponse;
import com.subbiah.interiors.enquiries.EnquiryService;
import com.subbiah.interiors.projects.ProjectDtos.ProjectDto;
import com.subbiah.interiors.projects.ProjectService;
import com.subbiah.interiors.services.CatalogService;
import com.subbiah.interiors.services.ServiceDtos.CategoryDto;
import com.subbiah.interiors.services.ServiceDtos.ServiceDto;
import com.subbiah.interiors.settings.WebsiteSettingEntity;
import com.subbiah.interiors.settings.WebsiteSettingRepository;
import com.subbiah.interiors.testimonials.TestimonialEntity;
import com.subbiah.interiors.testimonials.TestimonialRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/public")
public class PublicController {

    private final CatalogService catalogService;
    private final ProjectService projectService;
    private final EnquiryService enquiryService;
    private final TestimonialRepository testimonialRepository;
    private final WebsiteContentRepository contentRepository;
    private final WebsiteSettingRepository settingRepository;

    public PublicController(
        CatalogService catalogService,
        ProjectService projectService,
        EnquiryService enquiryService,
        TestimonialRepository testimonialRepository,
        WebsiteContentRepository contentRepository,
        WebsiteSettingRepository settingRepository
    ) {
        this.catalogService = catalogService;
        this.projectService = projectService;
        this.enquiryService = enquiryService;
        this.testimonialRepository = testimonialRepository;
        this.contentRepository = contentRepository;
        this.settingRepository = settingRepository;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of(
            "status", "UP",
            "service", "subbiah-interiors-api",
            "message", "Subbiah Interiors backend is running"
        );
    }

    @GetMapping("/services")
    public List<ServiceDto> services(@RequestParam(required = false) String division) {
        return catalogService.listPublishedServices(division);
    }

    @GetMapping("/services/{slug}")
    public ServiceDto serviceBySlug(@PathVariable String slug) {
        return catalogService.getPublishedBySlug(slug);
    }

    @GetMapping("/categories")
    public List<CategoryDto> categories() {
        return catalogService.listCategories(true);
    }

    @GetMapping("/projects")
    public List<ProjectDto> projects(@RequestParam(required = false) String category) {
        return projectService.listPublished(category);
    }

    @GetMapping("/projects/{slug}")
    public ProjectDto projectBySlug(@PathVariable String slug) {
        return projectService.getPublishedBySlug(slug);
    }

    @GetMapping("/testimonials")
    public List<TestimonialEntity> testimonials() {
        return testimonialRepository.findByPublishedTrueOrderByCreatedAtDesc();
    }

    @GetMapping("/content")
    public List<WebsiteContentEntity> content() {
        return contentRepository.findAll();
    }

    @GetMapping("/settings")
    public List<WebsiteSettingEntity> settings() {
        return settingRepository.findAll();
    }

    @PostMapping("/enquiries")
    @ResponseStatus(HttpStatus.CREATED)
    public CreateEnquiryResponse submitEnquiry(
        @Valid @RequestBody CreateEnquiryRequest req,
        HttpServletRequest httpReq
    ) {
        String ip = httpReq.getHeader("X-Forwarded-For");
        if (ip == null || ip.isBlank()) ip = httpReq.getRemoteAddr();
        return enquiryService.submit(req, ip);
    }
}
