import { ImageResponse } from "next/og";
import { getProfile } from "@/services/profile";

export const alt = "Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card used by any page without its own image. */
export default async function OpengraphImage() {
  const profile = await getProfile();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f8f8f5",
          color: "#16171a",
          padding: "72px 80px",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: "#6b6a66", fontFamily: "monospace" }}>
          <span>{profile.designation.toUpperCase()}</span>
          <span>{profile.location.toUpperCase()}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, lineHeight: 0.95, letterSpacing: -4, display: "flex" }}>
            {profile.name}
            <span style={{ color: "#c63f16" }}>.</span>
          </div>
          <div style={{ marginTop: 28, height: 2, width: 120, background: "#c63f16" }} />
        </div>
      </div>
    ),
    size,
  );
}
