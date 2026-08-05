import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/**
 * "JN" monogram, generated at build time.
 *
 * Rendered through ImageResponse rather than shipped as an `icon.svg` with a
 * <text> node: SVG favicons are rasterised by the browser with whatever font it
 * happens to resolve, which makes the mark inconsistent across platforms.
 * Baking it to PNG here keeps the letterforms identical everywhere.
 */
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
          background: "#6D3FEF",
          borderRadius: 14,
          color: "#FFFFFF",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1.5,
          fontFamily: "sans-serif",
        }}
      >
        JN
      </div>
    ),
    size,
  );
}
