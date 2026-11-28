import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Branded Open Graph card over one of the prepared photos in /assets/og. */
export async function renderOg({ image, label, title }: { image: "pcb" | "line"; label: string; title: string }) {
  const bg = await readFile(path.join(process.cwd(), "assets/og", `${image}.jpg`));
  const src = `data:image/jpeg;base64,${bg.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#020914" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={src} width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, rgba(2,9,20,0.97) 0%, rgba(2,9,20,0.88) 50%, rgba(2,9,20,0.2) 85%)",
          }}
        />
        <div style={{ position: "absolute", left: 72, top: 0, bottom: 0, width: 620, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#2F8BFF", fontSize: 20, letterSpacing: 4, textTransform: "uppercase" }}>
            <div style={{ width: 28, height: 2, background: "#2F8BFF" }} />
            {label}
          </div>
          <div style={{ marginTop: 26, fontSize: 60, lineHeight: 1.05, color: "rgba(255,255,255,0.94)", letterSpacing: -1.5 }}>{title}</div>
          <div style={{ marginTop: 30, fontSize: 24, color: "rgba(255,255,255,0.65)" }}>EMS Solutions India · Coimbatore</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
