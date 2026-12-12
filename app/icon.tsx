import { ImageResponse } from "next/og";
import { loadGoogleFont } from "@/lib/ogFont";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const font = await loadGoogleFont("Bebas Neue", "FG.");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c0b0a",
          borderRadius: 7,
          color: "#ece8e1",
          fontSize: font ? 24 : 18,
          fontWeight: 800,
          fontFamily: font ? "Bebas Neue" : "sans-serif",
          paddingTop: font ? 3 : 0,
        }}
      >
        FG<span style={{ color: "#ff6b35" }}>.</span>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Bebas Neue", data: font, style: "normal", weight: 400 }] : [],
    }
  );
}
