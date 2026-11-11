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
          background: "linear-gradient(135deg, #0a0a0f 0%, #111118 50%, #0a0a0f 100%)",
          fontFamily: "Inter, system-ui, sans-serif",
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
              "radial-gradient(circle at 30% 50%, rgba(99,102,241,0.15) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(139,92,246,0.1) 0%, transparent 50%)",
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
              fontSize: 28,
              fontWeight: 700,
              background: "linear-gradient(to right, #6366f1, #a78bfa)",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: 16,
              display: "flex",
            }}
          >
            FG
          </div>
          <h1
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: 8,
              display: "flex",
            }}
          >
            Federico Gewisgold
          </h1>
          <p
            style={{
              fontSize: 28,
              color: "#818cf8",
              fontWeight: 500,
              marginBottom: 24,
              display: "flex",
            }}
          >
            Backend & Automation Developer
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
            }}
          >
            {["Python", "n8n", "Data Pipelines", "REST APIs", "Docker"].map(
              (tech) => (
                <span
                  key={tech}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 8,
                    border: "1px solid rgba(99,102,241,0.3)",
                    color: "#9ca3af",
                    fontSize: 16,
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
            bottom: 32,
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#6b7280",
            fontSize: 16,
          }}
        >
          <span>fedegewis.vercel.app</span>
          <span style={{ color: "#4b5563" }}>|</span>
          <span>Buenos Aires, Argentina</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
