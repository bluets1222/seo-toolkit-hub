import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 14,
          background: "linear-gradient(135deg, #0f172a 0%, #312e81 55%, #4f46e5 100%)",
          color: "#ffffff",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            width: 10,
            height: 10,
            borderRadius: 9999,
            background: "#10b981",
          }}
        />
        <span style={{ fontSize: 30, fontWeight: 900, letterSpacing: "-0.05em", lineHeight: 1 }}>BS</span>
      </div>
    ),
    { ...size },
  );
}
