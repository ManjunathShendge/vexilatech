import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — software, AI and digital growth`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(60% 70% at 50% 0%, rgba(139,92,246,0.35), #050505 70%)",
          color: "#f5f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#c4b5fd" }}>
            V
          </div>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.02, letterSpacing: -3 }}>
          <span>We build software</span>
          <span style={{ color: "#c4b5fd" }}>that moves businesses forward.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a1a1aa" }}>
          Websites · Business software · SaaS · AI agents · SEO & GEO — {site.location.city}, worldwide
        </div>
      </div>
    ),
    size,
  );
}
