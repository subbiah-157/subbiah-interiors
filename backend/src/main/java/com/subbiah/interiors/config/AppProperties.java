package com.subbiah.interiors.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public record AppProperties(
    Cors cors,
    Security security,
    Admin admin,
    Cloudinary cloudinary
) {
    public record Cors(String allowedOrigins) {}

    public record Security(
        String jwtSecret,
        long jwtAccessExpirationMs,
        long jwtRefreshExpirationMs,
        long mfaChallengeExpirationMs,
        String mfaEncryptionKey
    ) {}

    public record Admin(
        String initialEmail,
        String initialPassword,
        String initialName
    ) {}

    public record Cloudinary(
        String cloudName,
        String apiKey,
        String apiSecret
    ) {}
}
