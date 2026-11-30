import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";

describe("Keystatic production access gate", () => {
  it("fails closed until GitHub App and Basic Auth settings are configured", async () => {
    const previousNodeEnv = process.env.NODE_ENV;
    const names = [
      "EDITOR_BASIC_AUTH_USER",
      "EDITOR_BASIC_AUTH_PASSWORD",
      "EDITOR_ALLOWED_ORIGINS",
      "KEYSTATIC_GITHUB_CLIENT_ID",
      "KEYSTATIC_GITHUB_CLIENT_SECRET",
      "KEYSTATIC_SECRET",
      "NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG",
    ] as const;
    const previousValues = Object.fromEntries(names.map((name) => [name, process.env[name]]));

    try {
      process.env.NODE_ENV = "production";
      for (const name of names) delete process.env[name];
      const response = await proxy(new NextRequest("https://ionicstudio.example/admin/content"));
      expect(response.status).toBe(503);
      expect(response.headers.get("x-robots-tag")).toContain("noindex");
    } finally {
      process.env.NODE_ENV = previousNodeEnv;
      for (const name of names) {
        const value = previousValues[name];
        if (value === undefined) delete process.env[name];
        else process.env[name] = value;
      }
    }
  });
});
