import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

/*
 * The preview shown when a link to the site is shared: the hero in miniature.
 * ImageResponse renders outside the browser, so Tailwind and the CSS tokens don't apply here:
 * it needs inline styles, and the colours repeat the @theme values in app/globals.css.
 * It uses ImageResponse's built-in font, because it can't read the woff2 files next/font serves.
 */
const charcoal = "#111114";
const offWhite = "#f5f3ee";
const violet = "#6e4bff";
const slate = "#6b6b76";

export const alt = `${site.name}: websites, shops and the software behind them. ${site.descriptor} in ${site.location}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Monogram({ height }: { height: number }) {
  return (
    <svg width={(height * 268) / 290} height={height} viewBox="0 0 268 290" fill={violet}>
      <path d="M3 5C3 2 5 0 9 0H175C226 0 268 45 268 100C268 145 232 182 188 190L127 134H170C191 134 207 120 207 100C207 78 190 60 170 60H70C63 60 58 58 53 53Z" />
      <path d="M0 60L255 290H168C164 290 161 289 158 286L8 148C3 143 0 137 0 130Z" />
      <path d="M0 170L52 218C61 227 65 236 65 246V290H0Z" />
    </svg>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: offWhite,
        color: charcoal,
        // image pixels, not page sizes, so numbers rather than rem
        paddingTop: 64,
        paddingBottom: 64,
        paddingLeft: 72,
        paddingRight: 72,
      }}
    >
      <div style={{ position: "absolute", right: -60, top: 40, display: "flex" }}>
        <Monogram height={560} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Monogram height={44} />
          <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1.2 }}>ropely</span>
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2.5 }}>
          Websites, shops and the software behind them.
        </div>
        <div style={{ display: "flex", fontSize: 28, color: slate }}>
          {site.descriptor} · {site.location}
        </div>
      </div>
    </div>,
    size,
  );
}
