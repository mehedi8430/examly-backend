# Auth Module Outline (JWT + RBAC)

## Goals

-   Replace Sanctum tokens with JWT access/refresh tokens
-   Provide admin and student authentication flows with RBAC enforcement
-   Maintain response envelope and endpoints parity

## Token Strategy

-   Access Token: short TTL (e.g., 15m), JWT signed with RS256/HS256
-   Refresh Token: long TTL (e.g., 7-30d), httpOnly secure cookie or stored client-side with rotation
-   Blacklist/rotation store: Redis or Mongo collection `refresh_tokens` (hashed)

## Passwords

-   Hash with bcrypt (cost 12+) or argon2id
-   On reset: signed token via email; single-use; expiry (15-60m)

## Entities

-   Admin: `{ _id, name, email, passwordHash, activeStatus, roles[], permissions[] }`
-   Student: `{ _id, name, email, phone?, passwordHash, ... }`
-   Optional: `roles` and `permissions` collections if not embedding

## Endpoints

### Admin

-   POST `/api/v1/admin/auth/register` → create admin (protected or bootstrap flow)
-   POST `/api/v1/admin/auth/login` → returns `{ accessToken, refreshToken? }`
-   POST `/api/v1/admin/logout` → revoke refresh token (and access optionally)
-   GET `/api/v1/admin/profile` → returns admin profile

### Student

-   POST `/api/v1/student/register`
-   POST `/api/v1/student/login` → `{ accessToken, refreshToken? }`
-   POST `/api/v1/student/logout`
-   POST `/api/v1/student/forgot-password` → sends email with reset link/token
-   POST `/api/v1/student/reset-password` → uses token to set new password
-   POST `/api/v1/student/resend-email-verification`
-   POST `/api/v1/student/verify-email` (protected)
-   GET `/api/v1/student/profile` / POST `/api/v1/student/profile`

### Token Refresh

-   POST `/api/v1/auth/refresh` → rotate refresh token and issue new access token

## Middleware

-   `authJWT(requiredRole?)`
    -   Verifies access token, attaches `req.user`
    -   Optionally enforces `requiredRole` (e.g., 'admin' or 'student')
-   `requirePermission(permission)`
    -   Checks `req.user.permissions` or derived from roles
-   `rateLimit`
-   `validate(schema)`

## RBAC Model

-   Minimal: embed `roles[]` and `permissions[]` on admin (and student if needed)
-   Role examples: `['admin', 'content-manager']`
-   Permission examples: `['question.create', 'question.delete', 'subscription.verify']`
-   Permission resolution: union of direct `permissions[]` + those from roles map

## JWT Claims

-   `sub`: user id
-   `role`: 'admin'|'student'
-   `scp` (optional): permissions
-   `iat`, `exp`

## Error Responses

-   Use response envelope:
    -   Success: `{ status: 'success', message, data, status_code }`
    -   Error: `{ status: 'error', message, errors?, status_code }`

## Security Considerations

-   Use httpOnly, secure cookies for refresh tokens if feasible
-   CORS with allowlist; strict origins and headers
-   Brute-force protection: login rate limiting and incremental backoff
-   Account enumeration: generic error on login
-   Rotating refresh tokens; revoke on logout

## Implementation Notes

-   Libraries: `jsonwebtoken`, `bcryptjs|argon2`, `express-validator|zod`, `helmet`, `cors`, `express-rate-limit`
-   Key management: env-configured secret/keys; rotate via key ids (kid) if using RS256
-   Testing: unit tests for guards, e2e for login/refresh/logout flows
