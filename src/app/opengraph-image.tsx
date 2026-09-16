import { ImageResponse } from "next/og";
import { practice } from "@/lib/site-data";

export const runtime = "edge";
export const alt = `${practice.name} — Family & Cosmetic Dentistry`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          background: "linear-gradient(135deg, #193e3a 0%, #227267 55%, #2f8f7f 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.15)",
            fontSize: 36,
            fontWeight: 700,
            marginBottom: 28,
          }}
        >
          W
        </div>
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
          {practice.name}
        </div>
        <div style={{ fontSize: 30, marginTop: 22, opacity: 0.9, maxWidth: 820 }}>
          {practice.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
