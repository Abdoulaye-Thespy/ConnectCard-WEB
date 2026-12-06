import { ImageResponse } from "next/og";
import { CUBE_PATH, CUBE_VIEWBOX } from "./components/brand-cube";
import { fr } from "./connectcard-content";

export const alt = fr.meta.ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f2f0e7", color: "#103c31" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width={52} height={60} viewBox={CUBE_VIEWBOX}><path d={CUBE_PATH} fill="#ba8437" /></svg>
          <span style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.05em" }}>{fr.nav.brand}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 76, letterSpacing: "-0.06em", lineHeight: 1.02, maxWidth: 900 }}>{fr.hero.title}</div>
          <div style={{ fontSize: 30, color: "#76867f" }}>{fr.hero.lead}</div>
        </div>
        <div style={{ display: "flex", height: 10, width: "100%" }}>
          <div style={{ flex: 3, background: "#103c31" }} />
          <div style={{ flex: 1, background: "#ba8437" }} />
        </div>
      </div>
    ),
    size,
  );
}
