import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Ryan Staskun — Graduate Software Engineer";

async function loadGoogleFont(family: string, italic = false) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:ital,wght@${italic ? "1,400" : "0,400"}&display=swap`,
  ).then((r) => r.text());

  // Prefer the `latin` subset, fall back to the last url() in the response.
  const latinBlock = css.split(/\/\*\s*latin\s*\*\//)[1] ?? css;
  const match = /url\(([^)]+)\)/.exec(latinBlock);
  if (!match) throw new Error(`Could not resolve font URL for ${family}`);
  return await fetch(match[1]).then((r) => r.arrayBuffer());
}

export default async function Image() {
  const [serifRegular, serifItalic, sans] = await Promise.all([
    loadGoogleFont("Instrument Serif", false),
    loadGoogleFont("Instrument Serif", true),
    loadGoogleFont("DM Sans", false),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#faf7f1",
          padding: "80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "DM Sans",
          color: "#1a1813",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 22,
            color: "#6b665a",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#5d7dab",
              marginRight: 16,
            }}
          />
          Available · Grad / Junior Roles
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Instrument Serif",
              fontSize: 200,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              display: "flex",
            }}
          >
            Ryan&nbsp;<span style={{ fontStyle: "italic", color: "#5d7dab" }}>Staskun.</span>
          </div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#6b665a" }}>
            Graduate Software Engineer · Sydney, Australia
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serifRegular, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
        { name: "DM Sans", data: sans, style: "normal", weight: 400 },
      ],
    },
  );
}
