import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Juridico Consultancy & Partners — Law, Built With Precision";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b0b0a",
          padding: "72px",
          border: "1px solid #26221a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 10, height: 10, backgroundColor: "#b49a6a", transform: "rotate(45deg)" }} />
          <div style={{ color: "#97907f", fontSize: 22, letterSpacing: 8, textTransform: "uppercase" }}>
            Juridico Consultancy &amp; Partners
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ color: "#f3efe7", fontSize: 92, lineHeight: 1.08, fontFamily: "Georgia, serif" }}>
            Law, built with
          </div>
          <div style={{ color: "#b49a6a", fontSize: 92, lineHeight: 1.05, fontFamily: "Georgia, serif", fontStyle: "italic" }}>
            precision.
          </div>
          <div style={{ color: "#97907f", fontSize: 27, marginTop: 18 }}>
            Corporate · Commercial · Legal — New Delhi &amp; seven cities across India
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
