# AutoEvolve website

The public marketing site, plus `/signup`, `/signin`, and `/verify`. This is a
plain static Vite build — no SSR, no Lovable runtime, no Cloudflare/Nitro
output, and no remote asset service. Auth calls go to `/api/auth/*`; the app's
cookie session is described in [`docs/authentication.md`](../docs/authentication.md).

## Provenance

The design was extracted from the Lovable-generated project rather than
rebuilt:

- Component, CSS, interactions and interaction tests: commit `ee38053` in
  `~/artistic-prompt-muse` (the newer of the two local copies).
- Product screenshots: the older snapshot at
  `~/Autoevolve-shorty/artistic-prompt-muse`, the only copy that still had the
  image files locally. `integration.jpeg` was renamed to `integrations.jpeg`
  to match the design's asset name.
- Removed: `@lovable.dev/vite-tanstack-config`, TanStack Start/Router, Nitro,
  Wrangler, `.lovable/`, `*.asset.json`, `/__l5e` asset URLs, the Lovable error
  reporter, the SSR error wrapper, the local Workers preview shim, and the
  unused component library.

## Stack

- React 19 + Vite 8, TypeScript, Tailwind 4 (`@tailwindcss/vite`).
- Radix Dialog and the two shadcn primitives the design uses (`button`,
  `dialog`), `lucide-react`, `class-variance-authority`, `clsx`,
  `tailwind-merge`.
- Archivo variable font, self-hosted via `@fontsource-variable/archivo`. No Google
  Fonts request.
- Vitest + jsdom for the marketing and auth interaction tests. No router
  dependency; the three auth paths are resolved from `window.location.pathname`.

## Commands

```sh
npm ci
npm run dev       # http://127.0.0.1:5173, proxies /api and /company to :8787
npm run build     # dist/
npm run preview   # http://127.0.0.1:4181, same proxy
npm test
npm run lint
```

`.npmrc` sets `legacy-peer-deps=true` because npm 10.9.8 crashes while
resolving jsdom's optional `canvas` peer (`Cannot read properties of null
(reading 'edgesOut')`). The lockfile is committed; `npm ci` works with it.
Remove the flag once npm fixes that arborist bug.

## Structure

```
index.html                 static head: title, description, OG/Twitter, favicon
src/main.tsx               mounts App, imports the font + global CSS
src/App.tsx                marketing /signup /signin /verify switch
src/components/autoevolve.tsx
src/components/auth.tsx    signup, sign-in, verification
src/styles.css             the complete design system (tokens + layout)
src/components/ui/         button, dialog
src/lib/utils.ts
src/assets/current/        current branded application previews, fingerprinted
src/assets/                legacy images retained for provenance
src/test/                  marketing + auth tests
public/brand/              actual AutoEvolve wordmark variants and original artwork
public/                    favicon, robots.txt, og.jpg
```

## Assets

Current product images are imported from `src/assets/current/` as optimized WebP
copies of the actual Phase 9 AutoEvolve application preview screenshots. They
are rendered from application components with illustrative fixture data, not
customer results. Vite fingerprints the files into `dist/site-assets/`.
The original JPEG assets are retained for historical provenance, not displayed.

The supplied company artwork and the shared light/dark wordmark variants are
in `public/brand/`. `public/og.jpg` is a 1200 × 630 social card made from the
actual logo and application preview. `index.html` uses absolute social image
URLs for the existing production domain.

See [the website upgrade roadmap](docs/website-upgrade.md) for Phase 0 scope
and release verification requirements.

## Build output and hosting

`dist/` is plain static files. `assetsDir` is `site-assets`, not `assets`,
because the dashboard already owns `/assets/*` on the same origin.

Serve `index.html` with `no-store`, and `/site-assets/*` with a one-year
immutable cache. A same-origin nginx shape once routing is decided:

```nginx
location /site-assets/ {
    alias /srv/website/site-assets/;
    access_log off;
    try_files $uri =404;
    add_header Cache-Control "public, max-age=31536000, immutable";
}

# Only if the marketing site owns "/". The app currently redirects "/" to
# /company/ui, so this needs a deliberate routing change (or a subdomain).
location = / {
    root /srv/website;
    try_files /index.html =404;
    add_header Cache-Control "no-store";
}
location = /signup { root /srv/website; try_files /index.html =404; }
location = /signin { root /srv/website; try_files /index.html =404; }
```

Until then this is a standalone `dist/` that can run on a separate host or
subdomain.

## Security

- No third-party requests: fonts, styles, scripts and images are all
  first-party. No analytics, no Lovable telemetry.
- No source maps in the production build.
- Headers belong at the host, not in the app. When this is wired to nginx,
  add: `Content-Security-Policy` (with `frame-ancestors 'none'`), HSTS,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`,
  `X-Content-Type-Options: nosniff`.
- Start free links use the existing `/signup` route. Legacy demo deep links
  open an informational dialog, not a data collection form. No demo booking
  endpoint is implemented. If booking is introduced later, use an actual
  delivery destination with validation, CSRF protection and rate limits.

## Auth environment

The dev/preview proxy forwards `/api` and `/company` to `http://127.0.0.1:8787`.
Set these when the app is not on the local default:

```sh
VITE_APP_URL=http://localhost:8787   # post-login/verification app origin
```

On the backend set `AUTH_VERIFY_BASE_URL` to this site's `/verify` URL and
`AUTH_COOKIE_SECURE=true` behind HTTPS. The cookie is host-scoped; serve the
site and app on the same host or plan a deliberate cookie-domain design.

## Next

1. Split the page into `SiteHeader`, `SiteFooter`, `DemoDialog` and field
   primitives so auth pages reuse the same chrome.
2. Add password reset, invitation acceptance, and a signed-out confirmation
   page once those backend flows exist.
3. Add route-level CSRF tokens before accepting cross-site form posts; the
   current cookie flow relies on `SameSite=Lax` and same-origin deployment.
4. Add screenshot regression on top of the interaction tests.

## Final frontend handover

See [Phase 3.6 release verification and OAuth handoff](docs/frontend-release.md).
