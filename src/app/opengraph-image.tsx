import { ImageResponse } from "next/og";

export const alt =
  "Priyanshu Shroti, full-stack and backend engineer. Open to full-time roles and freelance projects.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TEAL = "#00C7B7";
const INK = "#ECEFEC";
const MUTED = "#A8B1AE";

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
          background: "#0B0D0D",
          color: INK,
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, color: MUTED }}>
          <div style={{ width: 22, height: 22, background: TEAL, borderRadius: 3 }} />
          priyanshu-shroti.vercel.app
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Priyanshu Shroti</div>
          <div style={{ marginTop: 22, fontSize: 40, color: MUTED }}>
            Full-stack and backend engineer. I build production systems end to end.
          </div>
        </div>

        <div style={{ display: "flex", gap: 20, fontSize: 28 }}>
          <div style={{ display: "flex", border: `2px solid ${TEAL}`, color: TEAL, padding: "12px 22px", borderRadius: 8 }}>
            Hiring: full-time roles
          </div>
          <div style={{ display: "flex", background: TEAL, color: "#032421", padding: "12px 22px", borderRadius: 8 }}>
            Clients: start a project
          </div>
        </div>
      </div>
    ),
    size,
  );
}
