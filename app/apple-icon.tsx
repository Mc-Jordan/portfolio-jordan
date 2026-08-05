import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon. No rounded corners: iOS applies its own mask. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090B",
          backgroundImage:
            "radial-gradient(180px 140px at 30% 0%, rgba(124,92,255,0.55), transparent 70%)",
          color: "#FFFFFF",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -4,
          fontFamily: "sans-serif",
        }}
      >
        JN
      </div>
    ),
    size,
  );
}
