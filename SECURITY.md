# Security Practices

## Authentication

- **JWT (JSON Web Tokens):** Used for stateless API authentication. Tokens expire (e.g., 1 hour for access token) and are refreshed via refresh tokens.
- **Password Hashing:** Passwords encrypted using `bcrypt` (minimum 10 salt rounds) before storing in the database.

## API Security

- **Role-Based Access Control (RBAC):** Middleware checks `req.user.role` to ensure drivers cannot access owner/admin endpoints.
- **Rate Limiting:** IP-based rate limiting (e.g., `express-rate-limit`) to prevent DDoS attacks and brute-force logins.
- **Input Validation:** Use `Zod` or `Joi` to sanitize and validate all incoming request bodies and query parameters.
- **CORS:** Restrict Cross-Origin Resource Sharing to authorized frontend domains only.
- **Helmet:** Use `helmet` middleware in Express to set secure HTTP headers.

## Data Protection

- PII (Personally Identifiable Information) minimally collected.
- Sensitive environment variables (DB URLs, Stripe Keys, JWT Secrets) strictly maintained in `.env` files and never committed to source control.
