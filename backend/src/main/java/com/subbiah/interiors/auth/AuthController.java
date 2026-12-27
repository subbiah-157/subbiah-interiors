package com.subbiah.interiors.auth;

import com.subbiah.interiors.auth.AuthDtos.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public LoginChallengeResponse login(@Valid @RequestBody LoginRequest req, HttpServletRequest httpReq) {
        return authService.login(req, resolveIp(httpReq));
    }

    @PostMapping("/mfa/setup")
    public MfaSetupResponse setupMfa(@Valid @RequestBody MfaSetupRequest req) {
        return authService.setupMfa(req.mfaChallengeToken());
    }

    @PostMapping("/mfa/verify-setup")
    public AuthTokenResponse verifySetup(@Valid @RequestBody MfaVerifyRequest req, HttpServletRequest httpReq) {
        return authService.verifyMfaSetup(req, resolveIp(httpReq));
    }

    @PostMapping("/mfa/verify")
    public AuthTokenResponse verifyMfa(@Valid @RequestBody MfaVerifyRequest req, HttpServletRequest httpReq) {
        return authService.verifyMfa(req, resolveIp(httpReq));
    }

    @PostMapping("/refresh")
    public AuthTokenResponse refresh(@Valid @RequestBody RefreshRequest req) {
        return authService.refresh(req);
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@RequestBody(required = false) RefreshRequest req) {
        authService.logout(req != null ? req.refreshToken() : null);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/me")
    public AdminProfileResponse me(Authentication authentication) {
        return authService.getProfile(authentication.getName());
    }

    private String resolveIp(HttpServletRequest req) {
        String forwarded = req.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return req.getRemoteAddr();
    }
}
