import { NextRequest, NextResponse } from "next/server";
import { guard, ADMINS } from "@/lib/admin-guard";
import { getLeads } from "@/lib/db";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await guard(ADMINS);
  if (denied) return denied;

  try {
    const leads = await getLeads();

    const backupPayload = {
      version: "1.0",
      exportedAt: new Date().toISOString(),
      studio: "Ionic Design House - Cairo",
      data: {
        leads,
      },
    };

    const dateStr = new Date().toISOString().split("T")[0];
    const filename = `ionic-studio-db-backup-${dateStr}.json`;

    return new NextResponse(JSON.stringify(backupPayload, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error("Backup export failure:", error);
    return NextResponse.json(
      { error: "Failed to generate database backup" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const denied = await guard(ADMINS);
  if (denied) return denied;

  try {
    const body = await req.json();

    // Restore from uploaded snapshot
    if (body.action === "restore" && body.data) {
      const dbDir = path.join(process.cwd(), "data", "db");
      const leadsFile = path.join(dbDir, "leads.json");

      if (body.data.leads && Array.isArray(body.data.leads)) {
        await fs.promises.writeFile(
          leadsFile,
          JSON.stringify(body.data.leads, null, 2),
          "utf8"
        );
      }

      return NextResponse.json({
        success: true,
        message: "Database successfully restored from snapshot.",
      });
    }

    return NextResponse.json(
      { error: "Invalid action or missing backup payload" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Backup restore failure:", error);
    return NextResponse.json(
      { error: "Failed to execute database restoration" },
      { status: 500 }
    );
  }
}
