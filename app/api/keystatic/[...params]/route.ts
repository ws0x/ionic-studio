import { makeRouteHandler } from "@keystatic/next/route-handler";
import type { NextRequest } from "next/server";
import config from "@/keystatic.config";

// Build the GitHub-backed route handler at request time so a missing App secret
// cannot break public-site builds. The root proxy fails closed before these run.
function getHandlers() {
  return makeRouteHandler({ config });
}

export async function GET(request: NextRequest) {
  return getHandlers().GET(request);
}

export async function POST(request: NextRequest) {
  return getHandlers().POST(request);
}
