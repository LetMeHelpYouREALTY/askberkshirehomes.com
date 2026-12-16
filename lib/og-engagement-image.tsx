import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Luxury “ask questions” engagement card for OG / Twitter previews */
export function buildEngagementOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 45%, #78350f 120%)",
          color: "#fff",
          fontFamily: "Georgia, 'Times New Roman', serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "920px",
          }}
        >
          <p
            style={{
              fontSize: 22,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#fde68a",
              margin: 0,
            }}
          >
            Ask Berkshire Homes
          </p>
          <h1
            style={{
              fontSize: 58,
              lineHeight: 1.08,
              margin: 0,
              fontWeight: 600,
            }}
          >
            Ask the right questions before you buy.
          </h1>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.45,
              margin: 0,
              color: "#e7e5e4",
              maxWidth: "880px",
            }}
          >
            Las Vegas · Nevada · California · Arizona — Dr. Jan Duffy,
            Berkshire Hathaway HomeServices Nevada Properties
          </p>
          <p
            style={{
              fontSize: 22,
              margin: 0,
              color: "#fbbf24",
              fontWeight: 600,
            }}
          >
            (702) 842-1192 · Book a buyer consultation
          </p>
        </div>
        <div
          style={{
            position: "absolute",
            top: 48,
            right: 48,
            width: 280,
            height: 280,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 30% 30%, rgba(251,191,36,0.35), transparent 70%)",
          }}
        />
      </div>
    ),
    ogSize,
  );
}