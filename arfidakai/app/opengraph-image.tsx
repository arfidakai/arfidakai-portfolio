import { ImageResponse } from "next/og";

export const alt = "Arfida Nuha Pinata — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          color: "#ffffff",
          background:
            "linear-gradient(135deg, #0a0b0e 0%, #171a2a 58%, #30205d 100%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ color: "#c4b5fd", fontSize: 24, letterSpacing: 4 }}>
            ARFIDAKAI-PORTFOLIO.VERCEL.APP
          </div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>
            Arfida Nuha Pinata
          </div>
          <div style={{ color: "#d1d5db", fontSize: 42 }}>
            Full-Stack Developer
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, color: "#e5e7eb", fontSize: 25 }}>
          <span>React</span>
          <span>·</span>
          <span>Next.js</span>
          <span>·</span>
          <span>TypeScript</span>
          <span>·</span>
          <span>Node.js</span>
        </div>
      </div>
    ),
    size,
  );
}
