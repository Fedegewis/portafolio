import { ImageResponse } from "next/og";
import { loadGoogleFont } from "@/lib/ogFont";

export const alt = "Federico Gewisgold — Backend & Automation Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0c0b0a";
const BONE = "#ece8e1";
const EMBER = "#ff6b35";
const MUTED = "#a39b8f";

const DISPLAY_TEXT = "FEDERICOGEWISGOLD4+40–60%";
const BODY_TEXT =
  "BACKEND & AUTOMATION DEVELOPER Años de experiencia Tiempo manual reducido fedegewis.vercel.app · Buenos Aires, Argentina Python n8n Data Pipelines REST APIs Docker";

export default async function Image() {
  const [display, body] = await Promise.all([
    loadGoogleFont("Bebas Neue", DISPLAY_TEXT),
    loadGoogleFont("Space Grotesk:wght@500", BODY_TEXT),
  ]);

  const fonts = [
    ...(display ? [{ name: "Bebas Neue", data: display, style: "normal" as const, weight: 400 as const }] : []),
    ...(body ? [{ name: "Space Grotesk", data: body, style: "normal" as const, weight: 500 as const }] : []),
  ];
  const displayFont = display ? "Bebas Neue" : "sans-serif";
  const bodyFont = body ? "Space Grotesk" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          padding: "56px 72px",
          position: "relative",
          fontFamily: bodyFont,
        }}
      >
        {/* Ember glows */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -160,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(255,107,53,0.45) 0%, rgba(255,107,53,0) 65%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -300,
            left: -200,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(255,179,138,0.16) 0%, rgba(255,179,138,0) 65%)",
            display: "flex",
          }}
        />

        {/* Eyebrow */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: EMBER, fontSize: 24, letterSpacing: 4 }}>
          <div style={{ width: 12, height: 12, borderRadius: 9999, background: EMBER, display: "flex" }} />
          BACKEND & AUTOMATION DEVELOPER
        </div>

        {/* Giant name */}
        <div style={{ display: "flex", flexDirection: "column", fontFamily: displayFont, lineHeight: 0.85 }}>
          <div style={{ display: "flex", fontSize: 196, color: BONE }}>FEDERICO</div>
          <div style={{ display: "flex", fontSize: 196, color: EMBER, alignSelf: "flex-end" }}>GEWISGOLD</div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(236,232,225,0.15)",
            paddingTop: 24,
          }}
        >
          <div style={{ display: "flex", gap: 56 }}>
            {[
              { value: "4+", label: "Años de experiencia" },
              { value: "40–60%", label: "Tiempo manual reducido" },
            ].map((s) => (
              <div key={s.value} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", fontFamily: displayFont, fontSize: 64, color: BONE, lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ display: "flex", fontSize: 18, color: MUTED, marginTop: 6 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
            <div style={{ display: "flex", gap: 10 }}>
              {["Python", "n8n", "Data Pipelines", "REST APIs", "Docker"].map((tech) => (
                <div
                  key={tech}
                  style={{
                    display: "flex",
                    padding: "6px 16px",
                    borderRadius: 9999,
                    border: "1px solid rgba(236,232,225,0.2)",
                    color: BONE,
                    fontSize: 18,
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 18, color: MUTED }}>
              fedegewis.vercel.app · Buenos Aires, Argentina
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
