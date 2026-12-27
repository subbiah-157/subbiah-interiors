package com.subbiah.interiors.auth;

import com.subbiah.interiors.auth.AuthDtos.*;
import com.subbiah.interiors.config.AppProperties;
import com.subbiah.interiors.exception.ApiException;
import com.subbiah.interiors.security.AesEncryptionService;
import com.subbiah.interiors.security.JwtService;
import com.subbiah.interiors.security.RateLimitService;
import io.jsonwebtoken.Claims;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AdminRepository adminRepository;
    private final AdminMfaRepository mfaRepository;
    private final AdminRecoveryCodeRepository recoveryCodeRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final TotpService totpService;
    private final AesEncryptionService aesService;
    private final RateLimitService rateLimitService;
    private final AppProperties appProperties;
    private final SecureRandom secureRandom = new SecureRandom();

    public AuthService(
        AdminRepository adminRepository,
        AdminMfaRepository mfaRepository,
        AdminRecoveryCodeRepository recoveryCodeRepository,
        RefreshTokenRepository refreshTokenRepository,
        PasswordEncoder passwordEncoder,
        JwtService jwtService,
        TotpService totpService,
        AesEncryptionService aesService,
        RateLimitService rateLimitService,
        AppProperties appProperties
    ) {
        this.adminRepository = adminRepository;
        this.mfaRepository = mfaRepository;
        this.recoveryCodeRepository = recoveryCodeRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.totpService = totpService;
        this.aesService = aesService;
        this.rateLimitService = rateLimitService;
        this.appProperties = appProperties;
    }

    public LoginChallengeResponse login(LoginRequest req, String clientIp) {
        String normalizedEmail = req.email().trim().toLowerCase();
        rateLimitService.checkLimit("login:" + clientIp + ":" + normalizedEmail, 8, Duration.ofMinutes(5));

        AdminEntity admin = adminRepository.findByEmailIgnoreCase(normalizedEmail)
            .filter(AdminEntity::isActive)
            .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));

        if (!passwordEncoder.matches(req.password(), admin.getPasswordHash())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }

        boolean mfaEnabled = mfaRepository.findByAdminId(admin.getId())
            .map(AdminMfaEntity::isEnabled)
            .orElse(false);

        if (!mfaEnabled) {
            AuthTokenResponse tokens = issueTokens(admin, null);
            return new LoginChallengeResponse(
                false,
                false,
                null,
                tokens.accessToken(),
                tokens.refreshToken(),
                tokens.role(),
                tokens.email(),
                tokens.fullName()
            );
        }

        String challengeToken = jwtService.generateMfaChallengeToken(admin.getId(), admin.getEmail());
        return new LoginChallengeResponse(true, false, challengeToken, null, null, null, null, null);
    }

    public MfaSetupResponse setupMfa(String challengeToken) {
        AdminEntity admin = resolveAdminFromChallenge(challengeToken);
        return initMfaForAdmin(admin);
    }

    public MfaSetupResponse setupMfaForAdmin(String adminId) {
        AdminEntity admin = adminRepository.findById(adminId)
            .filter(AdminEntity::isActive)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Admin not found"));
        return initMfaForAdmin(admin);
    }

    private MfaSetupResponse initMfaForAdmin(AdminEntity admin) {
        AdminMfaEntity mfa = mfaRepository.findByAdminId(admin.getId()).orElseGet(() -> {
            AdminMfaEntity entity = new AdminMfaEntity();
            entity.setAdminId(admin.getId());
            return entity;
        });

        if (mfa.isEnabled()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "MFA is already enabled");
        }

        String secret = totpService.generateSecret();
        mfa.setEncryptedSecret(aesService.encrypt(secret));
        mfa.setEnabled(false);
        mfaRepository.save(mfa);

        return new MfaSetupResponse(secret, totpService.buildOtpAuthUri(admin.getEmail(), secret));
    }

    public List<String> verifyMfaSetupForAdmin(String adminId, String code) {
        AdminEntity admin = adminRepository.findById(adminId)
            .filter(AdminEntity::isActive)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Admin not found"));
        AdminMfaEntity mfa = mfaRepository.findByAdminId(admin.getId())
            .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "MFA setup not initiated"));

        String secret = aesService.decrypt(mfa.getEncryptedSecret());
        if (!totpService.verifyCode(secret, code.trim())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid authenticator code");
        }

        mfa.setEnabled(true);
        mfa.setVerifiedAt(Instant.now());
        mfaRepository.save(mfa);

        return generateAndStoreRecoveryCodes(admin.getId());
    }

    public void disableMfaForAdmin(String adminId) {
        mfaRepository.findByAdminId(adminId).ifPresent(mfa -> {
            mfa.setEnabled(false);
            mfa.setVerifiedAt(null);
            mfaRepository.save(mfa);
        });
        recoveryCodeRepository.deleteByAdminId(adminId);
    }

    public AuthTokenResponse verifyMfaSetup(MfaVerifyRequest req, String clientIp) {
        AdminEntity admin = resolveAdminFromChallenge(req.mfaChallengeToken());
        rateLimitService.checkLimit("mfa:" + clientIp + ":" + admin.getId(), 8, Duration.ofMinutes(5));

        AdminMfaEntity mfa = mfaRepository.findByAdminId(admin.getId())
            .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "MFA setup not initiated"));

        String secret = aesService.decrypt(mfa.getEncryptedSecret());
        if (!totpService.verifyCode(secret, req.code().trim())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid authenticator code");
        }

        mfa.setEnabled(true);
        mfa.setVerifiedAt(Instant.now());
        mfaRepository.save(mfa);

        List<String> plaintextCodes = generateAndStoreRecoveryCodes(admin.getId());
        return issueTokens(admin, plaintextCodes);
    }

    public AuthTokenResponse verifyMfa(MfaVerifyRequest req, String clientIp) {
        AdminEntity admin = resolveAdminFromChallenge(req.mfaChallengeToken());
        rateLimitService.checkLimit("mfa:" + clientIp + ":" + admin.getId(), 8, Duration.ofMinutes(5));

        AdminMfaEntity mfa = mfaRepository.findByAdminId(admin.getId())
            .filter(AdminMfaEntity::isEnabled)
            .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "MFA is not enabled"));

        String submitted = req.code().trim();
        String secret = aesService.decrypt(mfa.getEncryptedSecret());
        boolean valid = totpService.verifyCode(secret, submitted);

        if (!valid) {
            valid = consumeRecoveryCode(admin.getId(), submitted);
        }

        if (!valid) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid MFA or recovery code");
        }

        return issueTokens(admin, null);
    }

    public AuthTokenResponse refresh(RefreshRequest req) {
        String hash = sha256(req.refreshToken());
        RefreshTokenEntity existing = refreshTokenRepository.findByTokenHash(hash)
            .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Invalid refresh token"));

        if (existing.isRevoked() || existing.getExpiresAt().isBefore(Instant.now())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Refresh token expired or revoked");
        }

        existing.setRevoked(true);
        refreshTokenRepository.save(existing);

        AdminEntity admin = adminRepository.findById(existing.getAdminId())
            .filter(AdminEntity::isActive)
            .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Admin account inactive"));

        return issueTokens(admin, null);
    }

    public void logout(String refreshToken) {
        if (refreshToken == null || refreshToken.isBlank()) return;
        refreshTokenRepository.findByTokenHash(sha256(refreshToken)).ifPresent(rt -> {
            rt.setRevoked(true);
            refreshTokenRepository.save(rt);
        });
    }

    public AdminProfileResponse getProfile(String adminId) {
        AdminEntity admin = adminRepository.findById(adminId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Admin not found"));
        boolean mfaEnabled = mfaRepository.findByAdminId(adminId)
            .map(AdminMfaEntity::isEnabled)
            .orElse(false);
        return new AdminProfileResponse(admin.getId(), admin.getEmail(), admin.getFullName(), mfaEnabled);
    }

    private AdminEntity resolveAdminFromChallenge(String challengeToken) {
        try {
            Claims claims = jwtService.parseAndValidate(challengeToken, JwtService.TOKEN_TYPE_MFA_CHALLENGE);
            String adminId = claims.getSubject();
            return adminRepository.findById(adminId)
                .filter(AdminEntity::isActive)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Admin account unavailable"));
        } catch (ApiException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid or expired MFA challenge");
        }
    }

    private List<String> generateAndStoreRecoveryCodes(String adminId) {
        recoveryCodeRepository.deleteByAdminId(adminId);
        List<String> plaintext = new ArrayList<>();
        for (int i = 0; i < 8; i++) {
            String raw = String.format("%04X-%04X", secureRandom.nextInt(0xFFFF), secureRandom.nextInt(0xFFFF));
            plaintext.add(raw);
            AdminRecoveryCodeEntity entity = new AdminRecoveryCodeEntity();
            entity.setAdminId(adminId);
            entity.setCodeHash(passwordEncoder.encode(raw));
            entity.setUsed(false);
            recoveryCodeRepository.save(entity);
        }
        return plaintext;
    }

    private boolean consumeRecoveryCode(String adminId, String submitted) {
        List<AdminRecoveryCodeEntity> unused = recoveryCodeRepository.findByAdminIdAndUsedFalse(adminId);
        for (AdminRecoveryCodeEntity code : unused) {
            if (passwordEncoder.matches(submitted, code.getCodeHash())) {
                code.setUsed(true);
                code.setUsedAt(Instant.now());
                recoveryCodeRepository.save(code);
                return true;
            }
        }
        return false;
    }

    private AuthTokenResponse issueTokens(AdminEntity admin, List<String> recoveryCodes) {
        String accessToken = jwtService.generateAccessToken(admin.getId(), admin.getEmail());
        byte[] randomBytes = new byte[48];
        secureRandom.nextBytes(randomBytes);
        String rawRefresh = Base64.getUrlEncoder().withoutPadding().encodeToString(randomBytes);

        RefreshTokenEntity rt = new RefreshTokenEntity();
        rt.setAdminId(admin.getId());
        rt.setTokenHash(sha256(rawRefresh));
        rt.setExpiresAt(Instant.now().plusMillis(appProperties.security().jwtRefreshExpirationMs()));
        rt.setRevoked(false);
        refreshTokenRepository.save(rt);

        return new AuthTokenResponse(
            accessToken,
            rawRefresh,
            "ADMIN",
            admin.getEmail(),
            admin.getFullName(),
            recoveryCodes
        );
    }

    private String sha256(String value) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(value.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(hash);
        } catch (Exception ex) {
            throw new IllegalStateException("SHA-256 unavailable", ex);
        }
    }
}
