import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// The preview card shown when the site is shared on social media
export const alt = `${site.name} – Solicitor Apprentice and founder of Best Practice`;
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
          justifyContent: "center",
          padding: "96px",
          background: "#ffffff",
          color: "#18181b",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: "-0.02em" }}>
          {site.name}
        </div>
        <div style={{ marginTop: 28, fontSize: 36, color: "#52525b", lineHeight: 1.4 }}>
          Solicitor Apprentice at Lewis Silkin. Founder of Best Practice, on legal AI.
        </div>
      </div>
    ),
    size,
  );
}
