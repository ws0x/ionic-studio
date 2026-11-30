import { describe, it, expect } from "vitest";
import {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
} from "@/lib/db";

describe("Leads storage layer", () => {
  it("creates, retrieves, updates, and deletes leads", async () => {
    const initialLeads = await getLeads();
    expect(initialLeads.length).toBeGreaterThanOrEqual(0);

    const uniqueRef = `IONIC-TEST-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const lead = await createLead({
      referenceId: uniqueRef,
      name: "Tarek Client",
      phone: "01011112222",

      type: "Full finishing",
      stage: "Core & Shell",
      area: "250",
      city: "Katameya Dunes",
      details: "Villa turnkey finishing",
    });

    expect(lead.id).toMatch(/^lead_/);
    expect(lead.status).toBe("new");

    // 2. Retrieve
    const fetched = await getLeadById(lead.id);
    expect(fetched).not.toBeNull();
    expect(fetched?.name).toBe("Tarek Client");

    // 3. Update status & notes
    const updated = await updateLead(lead.id, {
      status: "survey_scheduled",
      notes: "Architectural inspection scheduled for Thursday 2pm.",
    });

    expect(updated?.status).toBe("survey_scheduled");
    expect(updated?.notes).toContain("Thursday 2pm");

    // 4. Delete
    const deleted = await deleteLead(lead.id);
    expect(deleted).toBe(true);

    const afterDelete = await getLeadById(lead.id);
    expect(afterDelete).toBeNull();
  });
});
