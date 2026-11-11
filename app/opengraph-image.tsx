import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Federico Gewisgold — Backend & Automation Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          background: "linear-gradient(145deg, #0f0f1a 0%, #1a1a2e 40%, #16162a 100%)",
          fontFamily: "Inter, system-ui, sans-serif",
          padding: "60px 80px",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.12) 0%, transparent 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: "#818cf8",
              marginBottom: 20,
              display: "flex",
              letterSpacing: "4px",
            }}
          >
            FG
          </div>
          <h1
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: 12,
              display: "flex",
              letterSpacing: "-1px",
            }}
          >
            Federico Gewisgold
          </h1>
          <p
            style={{
              fontSize: 34,
              color: "#a5b4fc",
              fontWeight: 600,
              marginBottom: 40,
              display: "flex",
            }}
          >
            Backend & Automation Developer
          </p>
          <div
            style={{
              display: "flex",
              gap: 16,
              alignItems: "center",
            }}
          >
            {["Python", "n8n", "Data Pipelines", "REST APIs", "Docker"].map(
              (tech) => (
                <span
                  key={tech}
                  style={{
                    padding: "10px 24px",
                    borderRadius: 12,
                    border: "2px solid rgba(99,102,241,0.4)",
                    background: "rgba(99,102,241,0.08)",
                    color: "#c4b5fd",
                    fontSize: 22,
                    fontWeight: 500,
                    display: "flex",
                  }}
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#6b7280",
            fontSize: 20,
          }}
        >
          <span style={{ color: "#9ca3af" }}>fedegewis.vercel.app</span>
          <span style={{ color: "#4b5563" }}>·</span>
          <span>Buenos Aires, Argentina</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
