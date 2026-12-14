## 18. Security

- React escapes output by default; avoid `dangerouslySetInnerHTML` (sanitize with DOMPurify if unavoidable). Validate URLs from users (block `javascript:` links).
- **Never trust the client:** enforce authorization on the server; hiding a button is not security.
- Tokens: prefer httpOnly, Secure, SameSite cookies over `localStorage` (which any XSS can read). Understand CSRF when using cookies.
- Set security headers: Content-Security-Policy, `frame-ancestors` (clickjacking), `X-Content-Type-Options`, HSTS. Understand CORS (it is enforced by browsers, configured on the server).
- Never put secrets in the frontend bundle; anything in `VITE_*` or `NEXT_PUBLIC_*` env vars is public.
- **Supply chain:** commit lockfiles, review new dependencies (maintenance, downloads, scripts), audit regularly (`npm audit`, GitLab dependency scanning), consider disabling install scripts for untrusted packages.
- Protect against open redirects, unsafe `postMessage`, unsafe file uploads, and leaking PII into logs or analytics.
- Use GitLab SAST, secret detection, and dependency scanning templates in CI.
- Do not roll your own auth or crypto.

### Example checking ownership when updating reading progress

Two readers can save the same article. Each has a personal progress entry, so the server needs the current reader's identity and the article ID for the update. Take the identity from a verified session and pass both values as query parameters.

```sql
UPDATE reading_list_entries
SET finished = $1
WHERE owner_id = $2 AND article_id = $3
RETURNING article_id;
```

If no row is returned, the handler can give the same 404 for an absent entry or for an entry outside the reader's list. The [in-memory handler](../codes/reading-progress/reading-progress.mts) shows the ownership check and validates the incoming boolean. Its tests demonstrate that saving one reader's progress leaves the other reader's copy intact. [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).
