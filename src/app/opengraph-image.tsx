import { ImageResponse } from "next/og";

export const alt = "DEU – Einbürgerungstest & Leben in Deutschland 2026 app";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#ffffff",
          padding: "64px 72px",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ position: "absolute", top: -60, right: 120, width: 180, height: 180, borderRadius: 999, backgroundColor: "#FFDD55" }} />
        <div style={{ position: "absolute", top: 230, right: 0, width: 140, height: 120, backgroundColor: "#9BD4E0" }} />
        <div style={{ position: "absolute", bottom: 0, right: 160, width: 260, height: 110, backgroundColor: "#BDE388" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 800, color: "#111" }}>
          DEÜ
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: "#3F93A5" }}>
            Einbürgerungstest · Leben in Deutschland 2026
          </div>
          <div style={{ marginTop: 16, fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#111" }}>
            Pass the citizenship test on your first try
          </div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#525252" }}>
            310 official questions · Mock exams · 16 Bundesländer · Translations
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          <div style={{ backgroundColor: "#111", color: "#fff", fontSize: 22, fontWeight: 700, padding: "12px 22px", borderRadius: 999 }}>
            Free on iOS &amp; Android
          </div>
          <div style={{ backgroundColor: "#FFDD55", color: "#111", fontSize: 22, fontWeight: 700, padding: "12px 22px", borderRadius: 999 }}>
            Rated 4.8 on the App Store
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
