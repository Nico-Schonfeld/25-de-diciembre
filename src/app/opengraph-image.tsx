import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Esta es una carta para el amor de mi vida. 25 de diciembre, nuestro primer mes.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(
    join(process.cwd(), "public/assets/memories/rio-sonrisa.jpeg"),
  );
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f4eadc",
          color: "#4a2c2c",
        }}
      >
        <img
          src={photoSrc}
          alt=""
          width={630}
          height={630}
          style={{
            width: 630,
            height: 630,
            objectFit: "cover",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 570,
            height: "100%",
            padding: "64px 56px",
            background: "#f7efe4",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 42,
              color: "#8d3b45",
              marginBottom: 28,
            }}
          >
            ♥
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 54,
              lineHeight: 1.15,
              fontWeight: 600,
            }}
          >
            Esta es una carta para el amor de mi vida
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 24,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#8a6a58",
            }}
          >
            25 de diciembre
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 8,
              fontSize: 24,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#8a6a58",
            }}
          >
            nuestro primer mes
          </div>
        </div>
      </div>
    ),
    size,
  );
}
