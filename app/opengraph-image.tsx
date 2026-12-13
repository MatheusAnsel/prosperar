import { ImageResponse } from "next/og";
import { company, brandLabel } from "@/lib/company";

export const alt = `${company.name}: ${brandLabel} na Zona Norte do Rio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #072c47 0%, #0b4b78 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{company.name}</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#d6e9f5" }}>{brandLabel}</div>
        <div style={{ fontSize: 32, marginTop: 40, color: "#a9d0ea" }}>
          Geladeira · Freezer · Máquina de lavar · Micro-ondas · Ar-condicionado
        </div>
        <div style={{ fontSize: 28, marginTop: 50 }}>
          {`${company.address.neighborhood}, Rio de Janeiro · ${company.phones[0]}`}
        </div>
      </div>
    ),
    size,
  );
}
