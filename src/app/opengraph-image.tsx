import { ImageResponse } from "next/og";

export const alt = "Peter Arachtingi — Full-Stack Software Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#f6f1e7",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#1c3140",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.04em",
            marginBottom: 28,
          }}
        >
          FULL-STACK SOFTWARE DEVELOPER
        </div>
        <div
          style={{
            display: "flex",
            color: "#2b2723",
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Peter Arachtingi
        </div>
        <div
          style={{
            display: "flex",
            color: "#5e574f",
            fontSize: 28,
            lineHeight: 1.4,
            maxWidth: 900,
          }}
        >
          Building software that helps businesses grow
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
