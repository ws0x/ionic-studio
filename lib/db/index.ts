import fs from "fs";
import path from "path";

export type LeadStatus =
  | "new"
  | "contacted"
  | "survey_scheduled"
  | "contract_signed"
  | "lost";

export interface Lead {
  id: string;
  referenceId: string;
  name: string;
  phone: string;
  type: string;
  stage: string;
  area: string;
  city: string;
  details: string;
  status: LeadStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

const DB_DIR = path.join(process.cwd(), "data", "db");
const LEADS_FILE = path.join(DB_DIR, "leads.json");

// Ensure directory exists
function ensureDir() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
}

// Atomic file writer with Windows locking resilience
async function writeJsonAtomic(filePath: string, data: unknown) {
  ensureDir();
  const tempPath = `${filePath}.${Date.now()}_${Math.random().toString(36).substring(2, 8)}.tmp`;
  const content = JSON.stringify(data, null, 2);
  await fs.promises.writeFile(tempPath, content, "utf8");

  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      await fs.promises.rename(tempPath, filePath);
      return;
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (attempt < 4 && (code === "EPERM" || code === "EBUSY")) {
        await new Promise((resolve) => setTimeout(resolve, 20 * (attempt + 1)));
      } else {
        try {
          await fs.promises.copyFile(tempPath, filePath);
          await fs.promises.unlink(tempPath).catch(() => {});
          return;
        } catch {
          await fs.promises.writeFile(filePath, content, "utf8");
          await fs.promises.unlink(tempPath).catch(() => {});
          return;
        }
      }
    }
  }
}

// Read JSON safely
function readJsonSync<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// ─── Leads Repository ────────────────────────────────────────────────────────
export async function getLeads(): Promise<Lead[]> {
  ensureDir();
  return readJsonSync<Lead[]>(LEADS_FILE, []);
}

export async function getLeadById(id: string): Promise<Lead | null> {
  const leads = await getLeads();
  return leads.find((l) => l.id === id || l.referenceId === id) || null;
}

export async function createLead(
  input: Omit<Lead, "id" | "status" | "createdAt" | "updatedAt"> & {
    status?: LeadStatus;
    notes?: string;
  }
): Promise<Lead> {
  const leads = await getLeads();
  const now = new Date().toISOString();
  const id = `lead_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

  const newLead: Lead = {
    ...input,
    id,
    status: input.status || "new",
    notes: input.notes || "",
    createdAt: now,
    updatedAt: now,
  };

  leads.unshift(newLead);
  await writeJsonAtomic(LEADS_FILE, leads);
  return newLead;
}

export async function updateLead(
  id: string,
  updates: Partial<Omit<Lead, "id" | "createdAt">>
): Promise<Lead | null> {
  const leads = await getLeads();
  const index = leads.findIndex((l) => l.id === id || l.referenceId === id);
  if (index === -1) return null;

  const updated: Lead = {
    ...leads[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  leads[index] = updated;
  await writeJsonAtomic(LEADS_FILE, leads);
  return updated;
}

export async function deleteLead(id: string): Promise<boolean> {
  const leads = await getLeads();
  const filtered = leads.filter((l) => l.id !== id && l.referenceId !== id);
  if (filtered.length === leads.length) return false;

  await writeJsonAtomic(LEADS_FILE, filtered);
  return true;
}
