import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

const TEAL = "#00C7B7";
const INK = "#ECEFEC";
const MUTED = "#A8B1AE";
const LINE = "#262C2B";

/**
 * The one Open Graph card design, shared by every page: a dark card with the
 * site address, a kicker, the title and a short line, plus up to four chips.
 */
export function ogImage({
  kicker,
  title,
  subtitle,
  chips = [],
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  chips?: string[];
}) {
  const titleSize = title.length > 48 ? 64 : title.length > 28 ? 76 : 92;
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
          padding: "64px 80px",
          fontFamily: "sans-serif",
          borderBottom: `14px solid ${TEAL}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26, color: MUTED }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 20, height: 20, background: TEAL, borderRadius: 3 }} />
            Priyanshu Shroti
          </div>
          <div style={{ display: "flex" }}>priyanshu-shroti.vercel.app</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: TEAL }}>
            {kicker}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: titleSize,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.04,
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ display: "flex", marginTop: 22, fontSize: 32, lineHeight: 1.3, color: MUTED, maxWidth: 1000 }}>
              {subtitle}
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 14, fontSize: 24, minHeight: 46 }}>
          {chips.slice(0, 4).map((chip) => (
            <div
              key={chip}
              style={{ display: "flex", border: `2px solid ${LINE}`, color: INK, padding: "8px 18px", borderRadius: 6 }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
