import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export const dynamic = "force-static";

/** Black square, paper letters, orange tick: the site's palette at 64 px. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "#111213",
          color: "#EDEDE9",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
          fontFamily: "sans-serif",
        }}
      >
        JN
        <div style={{ position: "absolute", left: 10, right: 10, bottom: 9, height: 4, background: "#F04E12" }} />
      </div>
    ),
    size,
  );
}
