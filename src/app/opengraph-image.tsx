import { ImageResponse } from "next/og";

export const alt = "Razzan Brilliant Nafis — Portfolio";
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
          backgroundColor: "#060B16",
          color: "#F3F0E8",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: -120,
            width: 720,
            height: 630,
            backgroundColor: "#3157E8",
            transform: "skewX(-16deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 22,
            height: 630,
            backgroundColor: "#5BD6FF",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 48,
            right: 64,
            width: 180,
            height: 12,
            backgroundColor: "#E75A3C",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "64px 80px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#5BD6FF",
                marginBottom: 24,
              }}
            >
              <span>CREATIVE &amp; DIGITAL PORTFOLIO</span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 78,
                fontWeight: 900,
                lineHeight: 0.95,
                textTransform: "uppercase",
                transform: "skewX(-8deg)",
              }}
            >
              <span>Razzan</span>
              <span>Brilliant</span>
              <span style={{ color: "#5BD6FF" }}>Nafis</span>
            </div>
            <div
              style={{
                marginTop: 28,
                fontSize: 28,
                color: "#F3F0E8",
                fontWeight: 600,
              }}
            >
              Design · Communication · Technology
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 280,
              height: 320,
              backgroundColor: "#101A2B",
              borderLeft: "10px solid #5BD6FF",
              transform: "skewX(-8deg)",
            }}
          >
            <span
              style={{
                fontSize: 210,
                fontWeight: 900,
                color: "#F3F0E8",
                lineHeight: 1,
              }}
            >
              R
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
