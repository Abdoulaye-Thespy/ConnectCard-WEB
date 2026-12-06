import { ImageResponse } from "next/og";
import { CUBE_PATH, CUBE_VIEWBOX } from "./components/brand-cube";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#103c31" }}>
        <svg width={104} height={120} viewBox={CUBE_VIEWBOX}><path d={CUBE_PATH} fill="#ba8437" /></svg>
      </div>
    ),
    size,
  );
}
