package com.subbiah.interiors.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.util.List;

public final class AuthDtos {

    private AuthDtos() {}

    public record LoginRequest(
        @NotBlank @Email String email,
        @NotBlank String password
    ) {}

    public record LoginChallengeResponse(
        boolean mfaRequired,
        boolean mfaSetupRequired,
        String mfaChallengeToken,
        String accessToken,
        String refreshToken,
        String role,
        String email,
        String fullName
    ) {}

    public record MfaSetupRequest(
        @NotBlank String mfaChallengeToken
    ) {}

    public record MfaSetupResponse(
        String secret,
        String otpauthUri
    ) {}

    public record MfaVerifyRequest(
        @NotBlank String mfaChallengeToken,
        @NotBlank String code
    ) {}

    public record AuthTokenResponse(
        String accessToken,
        String refreshToken,
        String role,
        String email,
        String fullName,
        List<String> recoveryCodes
    ) {}

    public record RefreshRequest(
        @NotBlank String refreshToken
    ) {}

    public record AdminProfileResponse(
        String id,
        String email,
        String fullName,
        boolean mfaEnabled
    ) {}
}
