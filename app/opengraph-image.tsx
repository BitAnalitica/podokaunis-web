import { ImageResponse } from "next/og";
import { OG_BG } from "@/lib/og-bg";

export const alt = "PodoKaunis · Podología en San Miguel, Lima";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#175952" }}>
        <img src={OG_BG} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, rgba(19,38,36,0.96) 0%, rgba(23,89,82,0.84) 55%, rgba(23,89,82,0.15) 100%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, color: "#F5F8F7", width: 860 }}>
          <div style={{ display: "flex", fontSize: 30, color: "#C7B299", letterSpacing: 4 }}>SAN MIGUEL · LIMA</div>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 800, marginTop: 18, lineHeight: 1.02 }}>PodoKaunis</div>
          <div style={{ display: "flex", fontSize: 46, marginTop: 20, color: "rgba(245,248,247,0.95)" }}>Podología · Cuidado y bienestar de tus pies</div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 36, color: "#C7B299" }}>Todos los días · 8:00 a. m. – 8:00 p. m.</div>
        </div>
      </div>
    ),
    size,
  );
}
