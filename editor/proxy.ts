import { NextResponse, type NextRequest } from "next/server";

// Basic-auth + origin gate for the content studio (same policy as the Makka editors).
// Local development is open; production fails closed until credentials are configured.
export async function proxy(request: NextRequest) {
  const production = process.env.NODE_ENV === "production";
  const username = process.env.EDITOR_BASIC_AUTH_USER?.trim() || "";
  const password = process.env.EDITOR_BASIC_AUTH_PASSWORD || "";
  const allowedOrigins = (process.env.EDITOR_ALLOWED_ORIGINS || "")
    .split(",")
    .map((o) => o.trim().replace(/\/$/, ""))
    .filter(Boolean);

  if (!production) return NextResponse.next();

  if (!username || !password || allowedOrigins.length === 0) {
    return new Response("Editor authentication is not configured", {
      status: 503,
      headers: securityHeaders(),
    });
  }

  const supplied = request.headers.get("authorization") || "";
  const encoded = supplied.startsWith("Basic ") ? supplied.slice(6) : "";
  let valid = false;
  try {
    const decoded = atob(encoded);
    const sep = decoded.indexOf(":");
    valid =
      sep > 0 &&
      (await constantTimeEqual(decoded.slice(0, sep), username)) &&
      (await constantTimeEqual(decoded.slice(sep + 1), password));
  } catch {
    valid = false;
  }

  if (!valid) {
    return new Response("Authentication required", {
      status: 401,
      headers: {
        ...securityHeaders(),
        "WWW-Authenticate": 'Basic realm="Ionic content studio", charset="UTF-8"',
      },
    });
  }

  if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method)) {
    const origin = (request.headers.get("origin") || "").replace(/\/$/, "");
    if (!origin || (origin !== request.nextUrl.origin && !allowedOrigins.includes(origin))) {
      return new Response("Origin rejected", { status: 403, headers: securityHeaders() });
    }
  }

  const response = NextResponse.next();
  for (const [name, value] of Object.entries(securityHeaders())) response.headers.set(name, value);
  return response;
}

export const config = { matcher: ["/keystatic/:path*", "/api/:path*"] };

function securityHeaders(): Record<string, string> {
  return {
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
  };
}

async function constantTimeEqual(left: string, right: string) {
  const [l, r] = await Promise.all([
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(left)),
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(right)),
  ]);
  const a = new Uint8Array(l);
  const b = new Uint8Array(r);
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a[i] || 0) ^ (b[i] || 0);
  return diff === 0;
}
