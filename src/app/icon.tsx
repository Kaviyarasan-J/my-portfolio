import { ImageResponse } from "next/og";
import { PORTFOLIO } from "@/data/portfolio";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 16,
          background: "#171614",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#faf9f6",
          fontFamily: "Georgia, serif",
          fontWeight: 500,
          borderRadius: 6,
          letterSpacing: "-0.04em",
        }}
      >
        {PORTFOLIO.monogram}
      </div>
    ),
    { ...size }
  );
}
