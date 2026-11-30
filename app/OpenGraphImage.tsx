import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Ionic Design House — Premium Architecture & Finishing Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const file = await readFile(path.join(process.cwd(), "public", "brand", "ionic-wordmark.png"));
  const logoSrc = `data:image/png;base64,${file.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          color: "#ffffff",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={logoSrc} height={56} style={{ height: 56 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>
            We Turn Spaces Into Masterpieces
          </div>
          <div style={{ fontSize: 30, color: "#c9a46a" }}>
            Turnkey contracting &amp; fine fit-outs · Egypt
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
