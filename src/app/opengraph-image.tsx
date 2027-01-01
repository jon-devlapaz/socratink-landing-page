import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, heroCard, site } from "@/lib/content";

/* The link preview: the hero's headline beside its example card, on the same ivory paper.
 * Static Newsreader instances (public/fonts/newsreader-*-400.ttf) because the image renderer reads no woff2. */
export const alt = `${site.tagline} An example Socratink card: ${heroCard.question}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const paper = "#fffcf0";
const paper2 = "#f2f0e9";
const ink = "#100f0f";
const muted = "#575653";
const quiet = "#686762";
const edge = "rgba(16, 15, 15, 0.2)";
const here = "#395895";

export default async function OpengraphImage() {
  const fonts = join(process.cwd(), "public/fonts");
  const [regular, italic] = await Promise.all([
    readFile(join(fonts, "newsreader-400.ttf")),
    readFile(join(fonts, "newsreader-italic-400.ttf")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 56, padding: "0 72px", background: paper, color: ink }}>
        <div style={{ display: "flex", flexDirection: "column", width: 470, gap: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: ink }} />
            {site.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Newsreader", fontSize: 72, lineHeight: 1.08, letterSpacing: -1.5 }}>
            <span>{hero.title.lead}</span>
            <span style={{ fontStyle: "italic" }}>{`${hero.title.stress}${hero.title.end}`}</span>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, position: "relative" }}>
          <div style={{ position: "absolute", left: 24, right: -16, top: 24, bottom: -14, background: paper2, border: `1px solid ${edge}`, borderRadius: 16, transform: "rotate(2deg)" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "100%", padding: 32, background: paper, border: `1px solid ${edge}`, borderRadius: 16, boxShadow: "0 20px 32px -16px rgba(0,0,0,0.26)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: ink }}>
              <span>{`${heroCard.number} / ${heroCard.topic}`}</span>
              <span style={{ color: quiet }}>{heroCard.state}</span>
            </div>
            <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 34, lineHeight: 1.25 }}>{heroCard.question}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, borderTop: `1px solid ${edge}`, paddingTop: 18 }}>
              <span style={{ fontSize: 17, color: here }}>{heroCard.noteLabel}</span>
              <span style={{ fontFamily: "Newsreader", fontStyle: "italic", fontSize: 27, lineHeight: 1.3, color: here }}>{heroCard.note}</span>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 72, bottom: 44, display: "flex", fontSize: 20, color: muted }}>socratink.ai</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: regular, style: "normal", weight: 400 },
        { name: "Newsreader", data: italic, style: "italic", weight: 400 },
      ],
    },
  );
}
