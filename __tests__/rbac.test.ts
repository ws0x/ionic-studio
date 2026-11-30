import { describe, it, expect } from "vitest";
import {
  validateUserCredentials,
  createSessionToken,
  parseAndVerifySessionToken,
  hasRouteAccess,
  ADMIN_USERS,
} from "@/lib/admin-auth";
import { POST as loginRoute } from "@/app/api/admin/auth/login/route";

describe("Role-Based Access Control (RBAC) Layer", () => {
  it("validates credentials correctly for each specific role", () => {
    // Super Admin / Director
    const adminUser = validateUserCredentials("admin", "ionic2026!");
    expect(adminUser).not.toBeNull();
    expect(adminUser?.role).toBe("super_admin");
    expect(adminUser?.username).toBe("admin");

    // Sales Representative
    const salesUser = validateUserCredentials("sales", "sales2026!");
    expect(salesUser).not.toBeNull();
    expect(salesUser?.role).toBe("sales_rep");
    expect(salesUser?.title).toBe("Finishing Consultant");

    // Invalid attempts
    expect(validateUserCredentials("sales", "wrongpass")).toBeNull();
    expect(validateUserCredentials("unknown", "anypass")).toBeNull();
    expect(validateUserCredentials("admin", "")).toBeNull();
  });

  it("supports backward compatible login without explicit username", () => {
    const defaultUser = validateUserCredentials(undefined, "ionic2026!");
    expect(defaultUser).not.toBeNull();
    expect(defaultUser?.role).toBe("super_admin");
  });

  it("encodes and decodes role and identity into signed session token", () => {
    const salesToken = createSessionToken({
      username: "sales",
      name: "Nouran El-Shamy",
      role: "sales_rep",
    });

    const parsed = parseAndVerifySessionToken(salesToken);
    expect(parsed).not.toBeNull();
    expect(parsed?.role).toBe("sales_rep");
    expect(parsed?.username).toBe("sales");
    expect(parsed?.name).toBe("Nouran El-Shamy");
    expect(parsed?.exp).toBeGreaterThan(Date.now());
  });

  it("enforces strict route access policies per role", () => {
    // Super admin has unrestricted access
    expect(hasRouteAccess("super_admin", "/admin")).toBe(true);
    expect(hasRouteAccess("super_admin", "/admin/leads")).toBe(true);
    expect(hasRouteAccess("super_admin", "/admin/packages")).toBe(true);

    // Sales Rep is restricted to leads
    expect(hasRouteAccess("sales_rep", "/admin/leads")).toBe(true);
    expect(hasRouteAccess("sales_rep", "/admin/leads/123")).toBe(true);
    expect(hasRouteAccess("sales_rep", "/admin")).toBe(false);
    expect(hasRouteAccess("sales_rep", "/admin/packages")).toBe(false);
  });

  it("authenticates via login API route with role and default destination", async () => {
    const req = new Request("http://localhost:3000/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "sales", password: "sales2026!" }),
    });

    const res = await loginRoute(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.user.role).toBe("sales_rep");
    expect(data.user.defaultRoute).toBe("/admin/leads");
    expect(data.user.name).toBe(ADMIN_USERS.sales.name);

    const setCookie = res.headers.get("set-cookie");
    expect(setCookie).toContain("ionic_admin_session");
  });
});
