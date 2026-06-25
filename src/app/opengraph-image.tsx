import { ImageResponse } from "next/og";

export const alt = "Mimi Crunch — Homemade Granola";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background:
            "radial-gradient(120% 90% at 50% 0%, #ffeef0 0%, #fdf6ee 50%, #f2e6d6 100%)",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* decorative bowl */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 168,
            height: 168,
            borderRadius: "9999px",
            background: "#ffffff",
            boxShadow: "0 24px 60px -22px rgba(207,124,134,0.55)",
            border: "2px solid #f0b7bc",
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: "0 0 9999px 9999px",
              background: "#f0b7bc",
              display: "flex",
            }}
          />
        </div>

        <div
          style={{
            marginTop: 40,
            display: "flex",
            alignItems: "baseline",
            fontSize: 92,
            fontWeight: 700,
            color: "#5b3a29",
            letterSpacing: -2,
          }}
        >
          Mimi <span style={{ color: "#cf7c86", marginLeft: 18 }}>Crunch</span>
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 34,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#8a6552",
          }}
        >
          Homemade Granola
        </div>
        <div
          style={{
            marginTop: 34,
            padding: "12px 30px",
            borderRadius: 9999,
            background: "#cf7c86",
            color: "#fdf6ee",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          No Added Sugar
        </div>
      </div>
    ),
    { ...size },
  );
}
