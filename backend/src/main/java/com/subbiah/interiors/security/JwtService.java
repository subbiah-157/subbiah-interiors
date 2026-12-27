package com.subbiah.interiors.security;

import com.subbiah.interiors.config.AppProperties;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

    public static final String TOKEN_TYPE_ACCESS = "ACCESS";
    public static final String TOKEN_TYPE_MFA_CHALLENGE = "MFA_CHALLENGE";

    private final SecretKey signingKey;
    private final long accessExpirationMs;
    private final long mfaChallengeExpirationMs;

    public JwtService(AppProperties properties) {
        byte[] keyBytes = properties.security().jwtSecret().getBytes(StandardCharsets.UTF_8);
        if (keyBytes.length < 32) {
            byte[] padded = new byte[32];
            System.arraycopy(keyBytes, 0, padded, 0, keyBytes.length);
            keyBytes = padded;
        }
        this.signingKey = Keys.hmacShaKeyFor(keyBytes);
        this.accessExpirationMs = properties.security().jwtAccessExpirationMs();
        this.mfaChallengeExpirationMs = properties.security().mfaChallengeExpirationMs();
    }

    public String generateAccessToken(String adminId, String email) {
        Date now = new Date();
        return Jwts.builder()
            .subject(adminId)
            .claim("email", email)
            .claim("role", "ADMIN")
            .claim("type", TOKEN_TYPE_ACCESS)
            .issuedAt(now)
            .expiration(new Date(now.getTime() + accessExpirationMs))
            .signWith(signingKey)
            .compact();
    }

    public String generateMfaChallengeToken(String adminId, String email) {
        Date now = new Date();
        return Jwts.builder()
            .subject(adminId)
            .claim("email", email)
            .claim("type", TOKEN_TYPE_MFA_CHALLENGE)
            .issuedAt(now)
            .expiration(new Date(now.getTime() + mfaChallengeExpirationMs))
            .signWith(signingKey)
            .compact();
    }

    public Claims parseAndValidate(String token, String expectedType) {
        Claims claims = Jwts.parser()
            .verifyWith(signingKey)
            .build()
            .parseSignedClaims(token)
            .getPayload();
        String actualType = claims.get("type", String.class);
        if (!expectedType.equals(actualType)) {
            throw new IllegalArgumentException("Invalid token type");
        }
        return claims;
    }
}
