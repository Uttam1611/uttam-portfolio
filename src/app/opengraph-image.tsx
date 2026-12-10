import { ImageResponse } from "next/og";

export const alt = "Uttam Singh, AI/ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b1f4b", color: "#f3f5fc", padding: 80 }}>
        <div style={{ display: "flex", fontSize: 28, color: "#ff4d8d" }}>Gurugram, India · Portfolio</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>Uttam Singh</div>
          <div style={{ fontSize: 40, marginTop: 24, color: "#b9c6ea" }}>AI / ML Engineer · Computer vision, signals, LLM agents</div>
        </div>
      </div>
    ),
    size,
  );
}
