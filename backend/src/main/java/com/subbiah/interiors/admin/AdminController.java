package com.subbiah.interiors.admin;

import com.subbiah.interiors.auth.AuthDtos.MfaSetupResponse;
import com.subbiah.interiors.auth.AuthService;
import com.subbiah.interiors.content.WebsiteContentEntity;
import com.subbiah.interiors.content.WebsiteContentRepository;
import com.subbiah.interiors.enquiries.EnquiryDtos.*;
import com.subbiah.interiors.enquiries.EnquiryRepository;
import com.subbiah.interiors.enquiries.EnquiryService;
import com.subbiah.interiors.exception.ApiException;
import com.subbiah.interiors.media.MediaAssetEntity;
import com.subbiah.interiors.media.MediaService;
import com.subbiah.interiors.projects.ProjectDtos.*;
import com.subbiah.interiors.projects.ProjectRepository;
import com.subbiah.interiors.projects.ProjectService;
import com.subbiah.interiors.services.CatalogService;
import com.subbiah.interiors.services.ServiceDtos.*;
import com.subbiah.interiors.services.ServiceRepository;
import com.subbiah.interiors.settings.WebsiteSettingEntity;
import com.subbiah.interiors.settings.WebsiteSettingRepository;
import com.subbiah.interiors.testimonials.TestimonialEntity;
import com.subbiah.interiors.testimonials.TestimonialRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AuthService authService;
    private final CatalogService catalogService;
    private final ProjectService projectService;
    private final EnquiryService enquiryService;
    private final MediaService mediaService;
    private final ProjectRepository projectRepository;
    private final ServiceRepository serviceRepository;
    private final EnquiryRepository enquiryRepository;
    private final TestimonialRepository testimonialRepository;
    private final WebsiteContentRepository contentRepository;
    private final WebsiteSettingRepository settingRepository;

    public AdminController(
        AuthService authService,
        CatalogService catalogService,
        ProjectService projectService,
        EnquiryService enquiryService,
        MediaService mediaService,
        ProjectRepository projectRepository,
        ServiceRepository serviceRepository,
        EnquiryRepository enquiryRepository,
        TestimonialRepository testimonialRepository,
        WebsiteContentRepository contentRepository,
        WebsiteSettingRepository settingRepository
    ) {
        this.authService = authService;
        this.catalogService = catalogService;
        this.projectService = projectService;
        this.enquiryService = enquiryService;
        this.mediaService = mediaService;
        this.projectRepository = projectRepository;
        this.serviceRepository = serviceRepository;
        this.enquiryRepository = enquiryRepository;
        this.testimonialRepository = testimonialRepository;
        this.contentRepository = contentRepository;
        this.settingRepository = settingRepository;
    }

    @GetMapping("/dashboard")
    public Map<String, Long> dashboardStats() {
        return Map.of(
            "totalProjects", projectRepository.count(),
            "totalServices", serviceRepository.count(),
            "totalEnquiries", enquiryRepository.count(),
            "newEnquiries", enquiryRepository.countByStatus("NEW"),
            "totalTestimonials", testimonialRepository.count()
        );
    }

    // --- Services ---
    @GetMapping("/services")
    public List<ServiceDto> listServices(@RequestParam(required = false) String division) {
        return catalogService.listAllServices(division);
    }

    @PostMapping("/services")
    @ResponseStatus(HttpStatus.CREATED)
    public ServiceDto createService(@Valid @RequestBody UpsertServiceRequest req) {
        return catalogService.createService(req);
    }

    @PutMapping("/services/{id}")
    public ServiceDto updateService(@PathVariable String id, @Valid @RequestBody UpsertServiceRequest req) {
        return catalogService.updateService(id, req);
    }

    @DeleteMapping("/services/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteService(@PathVariable String id) {
        catalogService.deleteService(id);
    }

    // --- Categories ---
    @GetMapping("/categories")
    public List<CategoryDto> listCategories() {
        return catalogService.listCategories(false);
    }

    @PostMapping("/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public CategoryDto createCategory(@Valid @RequestBody UpsertCategoryRequest req) {
        return catalogService.createCategory(req);
    }

    @PutMapping("/categories/{id}")
    public CategoryDto updateCategory(@PathVariable String id, @Valid @RequestBody UpsertCategoryRequest req) {
        return catalogService.updateCategory(id, req);
    }

    @DeleteMapping("/categories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCategory(@PathVariable String id) {
        catalogService.deleteCategory(id);
    }

    // --- Projects ---
    @GetMapping("/projects")
    public List<ProjectDto> listProjects() {
        return projectService.listAll();
    }

    @PostMapping("/projects")
    @ResponseStatus(HttpStatus.CREATED)
    public ProjectDto createProject(@Valid @RequestBody UpsertProjectRequest req) {
        return projectService.create(req);
    }

    @PutMapping("/projects/{id}")
    public ProjectDto updateProject(@PathVariable String id, @Valid @RequestBody UpsertProjectRequest req) {
        return projectService.update(id, req);
    }

    @DeleteMapping("/projects/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProject(@PathVariable String id) {
        projectService.delete(id);
    }

    @PostMapping("/projects/{id}/images")
    @ResponseStatus(HttpStatus.CREATED)
    public ProjectImageDto addProjectImage(@PathVariable String id, @Valid @RequestBody AddProjectImageRequest req) {
        return projectService.addImage(id, req);
    }

    @DeleteMapping("/projects/images/{imageId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProjectImage(@PathVariable String imageId) {
        projectService.deleteImage(imageId);
    }

    // --- Enquiries ---
    @GetMapping("/enquiries")
    public Page<EnquiryDto> listEnquiries(
        @RequestParam(required = false) String status,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "20") int size
    ) {
        return enquiryService.list(status, PageRequest.of(page, Math.min(size, 100)));
    }

    @PatchMapping("/enquiries/{id}/status")
    public EnquiryDto updateEnquiryStatus(@PathVariable String id, @Valid @RequestBody UpdateStatusRequest req) {
        return enquiryService.updateStatus(id, req.status());
    }

    @PostMapping("/enquiries/{id}/notes")
    @ResponseStatus(HttpStatus.CREATED)
    public EnquiryNoteDto addEnquiryNote(
        @PathVariable String id,
        @Valid @RequestBody AddNoteRequest req,
        Authentication auth
    ) {
        return enquiryService.addNote(id, req.note(), String.valueOf(auth.getCredentials()));
    }

    // --- Testimonials ---
    public record UpsertTestimonialRequest(
        @NotBlank String clientName,
        @NotBlank String projectType,
        @NotBlank String quote,
        @Min(1) @Max(5) int rating,
        boolean published
    ) {}

    @GetMapping("/testimonials")
    public List<TestimonialEntity> listTestimonials() {
        return testimonialRepository.findAll();
    }

    @PostMapping("/testimonials")
    @ResponseStatus(HttpStatus.CREATED)
    public TestimonialEntity createTestimonial(@Valid @RequestBody UpsertTestimonialRequest req) {
        TestimonialEntity t = new TestimonialEntity();
        t.setClientName(req.clientName());
        t.setProjectType(req.projectType());
        t.setQuote(req.quote());
        t.setRating(req.rating());
        t.setPublished(req.published());
        return testimonialRepository.save(t);
    }

    @PutMapping("/testimonials/{id}")
    public TestimonialEntity updateTestimonial(@PathVariable String id, @Valid @RequestBody UpsertTestimonialRequest req) {
        TestimonialEntity t = testimonialRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Testimonial not found"));
        t.setClientName(req.clientName());
        t.setProjectType(req.projectType());
        t.setQuote(req.quote());
        t.setRating(req.rating());
        t.setPublished(req.published());
        return testimonialRepository.save(t);
    }

    @DeleteMapping("/testimonials/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTestimonial(@PathVariable String id) {
        testimonialRepository.deleteById(id);
    }

    // --- Content & Settings ---
    public record UpdateContentRequest(@NotBlank String title, @NotBlank String body, String mediaUrl) {}
    public record UpdateSettingRequest(@NotBlank String settingValue) {}

    @GetMapping("/content")
    public List<WebsiteContentEntity> listContent() {
        return contentRepository.findAll();
    }

    @PutMapping("/content/{id}")
    public WebsiteContentEntity updateContent(@PathVariable String id, @Valid @RequestBody UpdateContentRequest req) {
        WebsiteContentEntity c = contentRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Content block not found"));
        c.setTitle(req.title());
        c.setBody(req.body());
        c.setMediaUrl(req.mediaUrl());
        c.setUpdatedAt(Instant.now());
        return contentRepository.save(c);
    }

    @GetMapping("/settings")
    public List<WebsiteSettingEntity> listSettings() {
        return settingRepository.findAll();
    }

    @PutMapping("/settings/{id}")
    public WebsiteSettingEntity updateSetting(@PathVariable String id, @Valid @RequestBody UpdateSettingRequest req) {
        WebsiteSettingEntity s = settingRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Setting not found"));
        s.setSettingValue(req.settingValue());
        s.setUpdatedAt(Instant.now());
        return settingRepository.save(s);
    }

    // --- Admin Panel MFA Management ---
    public record AdminMfaVerifyRequest(@NotBlank String code) {}
    public record AdminMfaActivatedResponse(boolean mfaEnabled, List<String> recoveryCodes) {}

    @PostMapping("/mfa/setup")
    public MfaSetupResponse setupPanelMfa(Authentication auth) {
        return authService.setupMfaForAdmin(auth.getName());
    }

    @PostMapping("/mfa/verify-setup")
    public AdminMfaActivatedResponse verifyPanelMfaSetup(
        Authentication auth,
        @Valid @RequestBody AdminMfaVerifyRequest req
    ) {
        List<String> codes = authService.verifyMfaSetupForAdmin(auth.getName(), req.code());
        return new AdminMfaActivatedResponse(true, codes);
    }

    @PostMapping("/mfa/disable")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void disablePanelMfa(Authentication auth) {
        authService.disableMfaForAdmin(auth.getName());
    }

    // --- Media ---
    @GetMapping("/media")
    public List<MediaAssetEntity> listMedia() {
        return mediaService.listAll();
    }

    @PostMapping("/media/upload")
    @ResponseStatus(HttpStatus.CREATED)
    public MediaAssetEntity uploadMedia(
        @RequestParam("file") MultipartFile file,
        @RequestParam(defaultValue = "subbiah-interiors") String folder,
        @RequestParam(required = false) String altText
    ) {
        return mediaService.upload(file, folder, altText);
    }

    @DeleteMapping("/media/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteMedia(@PathVariable String id) {
        mediaService.delete(id);
    }
}
