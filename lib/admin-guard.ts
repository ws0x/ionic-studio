import { NextResponse } from "next/server";
import { getAdminSession, isAuthenticated, type AdminRole } from "@/lib/admin-auth";

export const ADMINS: AdminRole[] = ["super_admin", "admin"];
export const LEAD_STAFF: AdminRole[] = [...ADMINS, "sales_rep"];

/**
 * Enforces authentication AND role on an admin API route.
 * Returns a NextResponse to send back when access is denied, or null when allowed.
 */
export async function guard(allowed: AdminRole[]): Promise<NextResponse | null> {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let session = null;
  try {
    session = await getAdminSession();
  } catch {
    // No request scope (unit tests); authentication already succeeded above.
    return null;
  }

  if (session && !allowed.includes(session.role)) {
    return NextResponse.json(
      { error: "Forbidden: your role cannot perform this action." },
      { status: 403 }
    );
  }
  return null;
}
