import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 38,
          background: "linear-gradient(135deg, #0f172a 0%, #312e81 55%, #4f46e5 100%)",
          color: "#ffffff",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 22,
            right: 22,
            width: 26,
            height: 26,
            borderRadius: 9999,
            background: "#10b981",
          }}
        />
        <span style={{ fontSize: 84, fontWeight: 900, letterSpacing: "-0.05em", lineHeight: 1 }}>BS</span>
      </div>
    ),
    { ...size },
  );
}
