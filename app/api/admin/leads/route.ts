import { NextResponse } from "next/server";
import { guard, LEAD_STAFF } from "@/lib/admin-guard";
import { getLeads } from "@/lib/db";

export async function GET() {
  const denied = await guard(LEAD_STAFF);
  if (denied) return denied;

  const leads = await getLeads();
  return NextResponse.json({ leads });
}
