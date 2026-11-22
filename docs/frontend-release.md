# AutoEvolve — Phase 3.6 frontend release handover

## Status
Frontend source handover complete; production release approval blocked by dependencies. Phase 3.5 is the frozen design baseline (Aivox hero, Sync product composition, existing glass-inspired product backdrops, actual AutoEvolve light dashboard). No runtime source, CSS, assets, endpoints, hosting or dependency changes in Phase 3.6. No deployment or live authentication performed. Google/GitHub remain disabled. Backend work belongs to the owner.

## Reproduce the production build
Use a connected environment with Node 22.22.2 or a compatible newer 22.x release and npm 10.9.8 (the package manager declared by the project). The lockfile contains jsdom and other packages requiring newer Node than the project's broad >=22.12 declaration; do not use Node 22.16.0. Keep the existing lockfile and .npmrc.

```sh
node --version
npm --version
npm ci
npm run build
npm test
npm run lint
npm run preview
```

Build runs semantic TypeScript checking then Vite. Expected output is dist/ with fingerprinted site-assets/ (not assets/). Do not deploy the offline fixture. Review output for legacy unused assets, exposed credentials and correct local fonts/images. Preview uses port 4181; do not send real auth requests during frontend-only checks. Use mocked requests or have the owner provide an authorized test environment.

## Phase 3.6 checklist
| Requirement | Result |
|---|---|
| Compare original source | Pass: 40 original tracked entries, 80 Phase 3.5 entries; none removed; 30 unchanged, 10 modified, 40 added before this documentation file |
| Preserve requests, payloads and routes | Pass: original appUrl, postAuth and submit function bodies identical; route dispatcher unchanged |
| Credentials | Partial: targeted source scan found no supplied Pexels key or common private-key/provider-token/secret-assignment patterns; production bundle scan pending |
| Production compilation / semantic TypeScript | Blocked: dependency installation; build reports missing vite/client and vitest/globals |
| Automated suite | Blocked: Vitest unavailable |
| SEO and public assets | Pass for static source: title, description, canonical, OG/Twitter metadata, robots, SVG favicon and 1200x630 OG image present. Live crawling and social preview untested. SPA serves the same head on auth paths; route-specific indexing policy is a future optional owner decision |
| Hosting integrity | Pass: headers, redirects, proxy, env files, Vite settings, package files byte-identical to original |
| Complete source and cumulative patch | Delivered with binary assets and symlink preserved; patch reconstruction checked separately |
| OAuth handoff | Documented below; no backend changes |
| Release report | Delivered with audit manifest, build logs and inherited visual evidence |

## Current contracts (unchanged)
- POST /api/auth/signup: email, password, company_name.
- POST /api/auth/login: email, password; successful login navigates to appUrl('/home').
- POST /api/auth/verify: token; success exposes Open workspace destination appUrl('/home').
- postAuth uses same-origin credentials and JSON, Content-Type application/json, X-Requested-With XMLHttpRequest.
- Public routes: /, /signup, /signin, /login (alias), /verify. Original dispatcher unchanged.
- Cloudflare Pages auth function forwards upstream requests and Set-Cookie; untouched. Owner configures AUTH_API_ORIGIN. VITE_APP_URL is public configuration, currently https://app.autoevolve.site, not a secret.
- Marketing bundle namespace /site-assets/ remains separate from dashboard /assets/. Existing CSP, cache and fallback policy unchanged.

## Owner's OAuth integration boundary
ProviderOptions in src/components/auth.tsx renders disabled Continue with Google and Continue with GitHub buttons and an explanation. Do not enable until actual provider initiation/callback contracts, identity linking, existing account/workspace creation, session issuance and redirect behavior are implemented and tested by the owner. No invented endpoint URLs. Keep credentials server-side, request only identity scopes, handle cancellation, conflicts, private/unverified email and provider errors. Retain email signup/login/verification. New and returning users must enter the existing appropriate onboarding/workspace flow. After integration, owner can supply actual contracts for frontend wiring if desired. No repository access is required just to authenticate with GitHub.

## Release gates still open
1. Connected npm ci, semantic TypeScript, Vite build, Vitest and lint.
2. Actual production React/Radix/Lucide/Archivo rendering; dialog Escape, focus trap and restoration; comprehensive accessibility/contrast/touch target review.
3. Production bundle credential scan, asset exclusion, layout shift, performance profiling and responsive screenshot regression.
4. Owner's live authentication, session/redirect, production domain and deployment verification. OAuth may remain disabled for an email-only launch; don't claim provider authentication is live.

Phase 3.5 evidence: 18 of 24 checks passed in isolated scope, five partial, one pending. 30 route/viewport checks, 210 interactions, 24 supplementary checks, eight pixel-identical resting-state comparisons. These are inherited evidence, not new production tests. No actual service availability claim or deployment.
