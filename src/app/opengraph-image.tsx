import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "STAT6 | Website development, SEO, GEO, ads, AI marketing and personal branding";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const services = [
  "Website Development",
  "Web Applications",
  "SEO",
  "GEO & AI Search",
  "Google Ads",
  "Meta Ads",
  "AI Marketing",
  "Personal Branding",
];

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public", "stat6-logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#fbfcf8",
          color: "#0b1a10",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={252} height={75} alt="" />
          <div style={{ display: "flex", fontSize: 22, color: "#0b8a43", letterSpacing: 3 }}>DIGITAL GROWTH PARTNER</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1, letterSpacing: -3, textTransform: "uppercase" }}>
            We build business growth engines.
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 40 }}>
            {services.map((s) => (
              <div
                key={s}
                style={{
                  display: "flex",
                  fontSize: 26,
                  padding: "10px 22px",
                  marginRight: 14,
                  marginBottom: 14,
                  borderRadius: 999,
                  border: "2px solid #0b1a10",
                  background: s === "SEO" || s === "GEO & AI Search" ? "#b7f34a" : "transparent",
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size
  );
}
