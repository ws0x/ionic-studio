import { describe, it, expect, vi, afterEach } from "vitest";
import * as authModule from "@/lib/admin-auth";
import { guard, ADMINS, LEAD_STAFF } from "@/lib/admin-guard";
import { pageMetadata } from "@/lib/seo";

const session = (role: authModule.AdminRole) => ({ username: "u", name: "U", role, exp: Date.now() + 1000 });

describe("admin role guard", () => {
  afterEach(() => vi.restoreAllMocks());

  it("returns 401 when not authenticated", async () => {
    vi.spyOn(authModule, "isAuthenticated").mockResolvedValue(false);
    const res = await guard(ADMINS);
    expect(res?.status).toBe(401);
  });

  it("returns 403 when the role is not permitted", async () => {
    vi.spyOn(authModule, "isAuthenticated").mockResolvedValue(true);
    vi.spyOn(authModule, "getAdminSession").mockResolvedValue(session("sales_rep"));
    const res = await guard(ADMINS);
    expect(res?.status).toBe(403);
  });

  it("allows a permitted role", async () => {
    vi.spyOn(authModule, "isAuthenticated").mockResolvedValue(true);
    vi.spyOn(authModule, "getAdminSession").mockResolvedValue(session("sales_rep"));
    expect(await guard(LEAD_STAFF)).toBeNull();
  });
});

describe("pageMetadata", () => {
  it("sets canonical and OG fields", () => {
    const m = pageMetadata({ path: "/about", title: "About", description: "d" });
    expect(m.alternates?.canonical).toBe("/about");
    expect(m.openGraph?.title).toBe("About");
    expect(m.robots).toBeUndefined();
  });

  it("marks private pages noindex", () => {
    const m = pageMetadata({ path: "/track", title: "T", description: "d", noindex: true });
    expect(m.robots).toEqual({ index: false, follow: false });
  });
});
