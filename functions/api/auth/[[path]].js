/**
 * Cloudflare Pages Function: the only browser-facing auth API on the base
 * domain. It forwards `/api/auth/*` to the app subdomain so the website can
 * stay same-origin while the app runs behind the Tunnel.
 *
 * Required Pages environment variable:
 *   AUTH_API_ORIGIN = https://app.example.com
 *
 * The app sets the parent-domain, Secure, HttpOnly session cookie. This
 * function forwards Set-Cookie untouched; it does not create cookies itself.
 */
export async function onRequest(context) {
  const { request, env } = context;
  const origin = (env.AUTH_API_ORIGIN || "").trim().replace(/\/$/, "");
  if (!origin) {
    return new Response("AUTH_API_ORIGIN is not configured", { status: 503 });
  }

  const incoming = new URL(request.url);
  const target = `${origin}${incoming.pathname}${incoming.search}`;
  const headers = new Headers(request.headers);
  headers.delete("host");
  // Never trust a browser-supplied forwarding header.
  headers.delete("X-AutoEvolve-Client-IP");
  const clientIp = request.headers.get("CF-Connecting-IP") || "";
  if (clientIp) headers.set("X-AutoEvolve-Client-IP", clientIp);

  const method = request.method.toUpperCase();
  const upstream = await fetch(target, {
    method,
    headers,
    body: method === "GET" || method === "HEAD" ? undefined : request.body,
    redirect: "manual",
  });

  const responseHeaders = new Headers(upstream.headers);
  const cookies =
    typeof upstream.headers.getSetCookie === "function" ? upstream.headers.getSetCookie() : [];
  if (cookies.length) {
    responseHeaders.delete("set-cookie");
    for (const cookie of cookies) responseHeaders.append("set-cookie", cookie);
  }
  // Keep the token-bearing verification POST and auth responses out of caches.
  responseHeaders.set("Cache-Control", "no-store");
  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}
