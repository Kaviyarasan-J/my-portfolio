import { ImageResponse } from "next/og";
import { PORTFOLIO } from "@/data/portfolio";

export const alt = `${PORTFOLIO.name} — ${PORTFOLIO.role}`;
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
          background: "#faf9f6",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          color: "#171614",
          fontFamily: "Georgia, serif",
          border: "1px solid #e5e1d8",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            fontSize: 24,
            color: "#6c6861",
            fontFamily: "sans-serif",
          }}
        >
          <span>{PORTFOLIO.domain}</span>
          <span>{PORTFOLIO.role}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 88,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#171614",
            }}
          >
            {PORTFOLIO.name}
            <span style={{ color: "#9a4d2e" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 32,
              lineHeight: 1.35,
              color: "#4a4742",
              maxWidth: 900,
              fontFamily: "sans-serif",
            }}
          >
            Software Systems Engineer 2 at HP Inc · AI pipelines, full-stack systems &amp; cloud architecture.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e5e1d8",
            paddingTop: 28,
            fontSize: 22,
            color: "#6c6861",
            fontFamily: "sans-serif",
          }}
        >
          <span>{PORTFOLIO.email}</span>
          <span>{PORTFOLIO.location}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
