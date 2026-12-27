# Authentication & TOTP MFA Architecture

## 1. Single Role Model
- Only `ROLE_ADMIN` exists.
- Public visitors have anonymous read access to published catalog endpoints and `POST /api/v1/public/enquiries`.
- Public admin registration is disabled. Initial admin is provisioned on startup only if `admins` is empty, using `ADMIN_INITIAL_*` environment variables.

## 2. Two-Step Login Flow
1. `POST /api/v1/auth/login` validates email + BCrypt password.
   - Rate-limited by IP/email via Redis (or in-memory fallback when Redis is unavailable in dev/test).
   - Never issues an admin access token at step 1.
   - Returns a short-lived `mfaChallengeToken` (5 minutes) and `mfaRequired: true` / `mfaSetupRequired: boolean`.
2. If MFA is not yet enrolled, admin uses `POST /api/v1/auth/mfa/setup` (with challenge token or authenticated session) to generate a TOTP secret + `otpauth://` QR URI, then `POST /api/v1/auth/mfa/verify-setup` to confirm the first 6-digit code and receive 8 single-use BCrypt-hashed recovery codes.
3. `POST /api/v1/auth/mfa/verify` validates the 6-digit TOTP code (or a single-use recovery code) against the challenge token, then issues:
   - Short-lived JWT `accessToken` (15m)
   - Rotating `refreshToken` (7d, stored hashed in `refresh_tokens` + HTTP-only cookie / rotation endpoint).
