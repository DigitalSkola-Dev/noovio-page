import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Interim share image generated at build time. Replace this file with a
// static `opengraph-image.png` (1200x630) once the design asset is ready.

export const alt = "Noovio: Platform Knowledge Management AI Perusahaan (Nio)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/icons/logo.svg"),
    "base64"
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #081646 0%, #003eff 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img
            src={`data:image/svg+xml;base64,${logo}`}
            width={88}
            height={88}
            alt=""
          />
          <div style={{ fontSize: 56, letterSpacing: -1 }}>Noovio</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 64, lineHeight: 1.15, maxWidth: 980 }}>
            Platform Knowledge Management AI Perusahaan
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.4,
              color: "#cfe0ff",
              maxWidth: 940,
            }}
          >
            Asisten AI Nio menjawab pertanyaan karyawan dari SOP, katalog, dan
            manual langsung dari HP.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              width: 120,
              height: 8,
              borderRadius: 4,
              background: "#00dbd2",
            }}
          />
          <div style={{ fontSize: 28, color: "#cfe0ff" }}>noovio.co.id</div>
        </div>
      </div>
    ),
    size
  );
}
