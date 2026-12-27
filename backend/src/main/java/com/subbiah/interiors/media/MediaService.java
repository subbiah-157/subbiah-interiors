package com.subbiah.interiors.media;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.subbiah.interiors.config.AppProperties;
import com.subbiah.interiors.exception.ApiException;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class MediaService {

    private static final Set<String> ALLOWED_CONTENT_TYPES = Set.of(
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/avif"
    );
    private static final long MAX_BYTES = 10L * 1024L * 1024L;

    private final MediaAssetRepository mediaRepository;
    private final AppProperties appProperties;

    public MediaService(MediaAssetRepository mediaRepository, AppProperties appProperties) {
        this.mediaRepository = mediaRepository;
        this.appProperties = appProperties;
    }

    public List<MediaAssetEntity> listAll() {
        return mediaRepository.findAllByOrderByCreatedAtDesc();
    }

    public MediaAssetEntity upload(MultipartFile file, String folder, String altText) {
        if (file == null || file.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "File must not be empty");
        }
        if (file.getSize() > MAX_BYTES) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "File exceeds 10MB limit");
        }
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_CONTENT_TYPES.contains(contentType.toLowerCase())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Unsupported file type. Only JPEG, PNG, WEBP, and AVIF images are allowed.");
        }
        String filename = file.getOriginalFilename() != null ? file.getOriginalFilename().toLowerCase() : "";
        if (filename.endsWith(".svg") || filename.endsWith(".html") || filename.endsWith(".js") || filename.endsWith(".exe")) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Potentially unsafe file extension rejected");
        }

        String safeFolder = (folder == null || folder.isBlank()) ? "subbiah-interiors" : folder.replaceAll("[^a-zA-Z0-9/_-]", "");
        String cloudName = appProperties.cloudinary().cloudName();
        String apiKey = appProperties.cloudinary().apiKey();
        String apiSecret = appProperties.cloudinary().apiSecret();

        String publicId;
        String secureUrl;

        if (cloudName != null && !cloudName.isBlank() && apiKey != null && !apiKey.isBlank() && apiSecret != null && !apiSecret.isBlank()) {
            try {
                Cloudinary cloudinary = new Cloudinary(ObjectUtils.asMap(
                    "cloud_name", cloudName,
                    "api_key", apiKey,
                    "api_secret", apiSecret,
                    "secure", true
                ));
                Map<?, ?> res = cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap(
                    "folder", safeFolder,
                    "resource_type", "image"
                ));
                publicId = String.valueOf(res.get("public_id"));
                secureUrl = String.valueOf(res.get("secure_url"));
            } catch (IOException ex) {
                throw new ApiException(HttpStatus.BAD_GATEWAY, "Failed to upload media to Cloudinary");
            }
        } else {
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "Cloudinary is not configured in this environment");
        }

        MediaAssetEntity asset = new MediaAssetEntity();
        asset.setPublicId(publicId);
        asset.setUrl(secureUrl);
        asset.setFolder(safeFolder);
        asset.setAltText(altText);
        asset.setResourceType("image");
        return mediaRepository.save(asset);
    }

    public void delete(String id) {
        mediaRepository.deleteById(id);
    }
}
