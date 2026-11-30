import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") return NextResponse.next();

  const username = process.env.EDITOR_BASIC_AUTH_USER?.trim() || "";
  const password = process.env.EDITOR_BASIC_AUTH_PASSWORD || "";
  const appCredentials = [
    process.env.KEYSTATIC_GITHUB_CLIENT_ID,
    process.env.KEYSTATIC_GITHUB_CLIENT_SECRET,
    process.env.KEYSTATIC_SECRET,
    process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG,
  ];
  const allowedOrigins = (process.env.EDITOR_ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);

  if (!username || !password || !appCredentials.every(Boolean) || allowedOrigins.length === 0) {
    return new Response("Content studio authentication is not configured", {
      status: 503,
      headers: securityHeaders(),
    });
  }

  const authorization = request.headers.get("authorization") || "";
  const encoded = authorization.startsWith("Basic ") ? authorization.slice(6) : "";
  let valid = false;
  try {
    const decoded = atob(encoded);
    const separator = decoded.indexOf(":");
    valid =
      separator > 0 &&
      (await constantTimeEqual(decoded.slice(0, separator), username)) &&
      (await constantTimeEqual(decoded.slice(separator + 1), password));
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

export const config = { matcher: ["/admin/content/:path*", "/api/keystatic/:path*"] };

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
  const [leftHash, rightHash] = await Promise.all([
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(left)),
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(right)),
  ]);
  const a = new Uint8Array(leftHash);
  const b = new Uint8Array(rightHash);
  let difference = a.length ^ b.length;
  for (let index = 0; index < Math.max(a.length, b.length); index++) {
    difference |= (a[index] || 0) ^ (b[index] || 0);
  }
  return difference === 0;
}
