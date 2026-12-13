// Gera imagens placeholder (substituir pelas fotos reais com o MESMO nome e proporção).
// Uso: node scripts/placeholders.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const items = [
  ["loja-fachada", 1200, 800, "Foto da fachada da loja"],
  ["equipe", 1200, 800, "Foto da equipe"],
  ["servico-geladeira", 1200, 800, "Foto: conserto de geladeira"],
  ["servico-freezer", 1200, 800, "Foto: conserto de freezer"],
  ["servico-maquina-de-lavar", 1200, 800, "Foto: conserto de máquina de lavar"],
  ["servico-lava-e-seca", 1200, 800, "Foto: conserto de lava e seca"],
  ["servico-micro-ondas", 1200, 800, "Foto: conserto de micro-ondas"],
  ["servico-ar-condicionado", 1200, 800, "Foto: ar-condicionado"],
  ["pecas-balcao", 1200, 800, "Foto: balcão de peças"],
];

mkdirSync("public/images", { recursive: true });
for (const [name, w, h, label] of items) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <rect width="100%" height="100%" fill="#d6e9f5"/>
  <rect x="24" y="24" width="${w - 48}" height="${h - 48}" fill="none" stroke="#0b4b78" stroke-width="4" stroke-dasharray="16 12"/>
  <text x="50%" y="48%" font-family="DejaVu Sans, sans-serif" font-size="44" fill="#072c47" text-anchor="middle">${label}</text>
  <text x="50%" y="56%" font-family="DejaVu Sans, sans-serif" font-size="28" fill="#0b4b78" text-anchor="middle">placeholder ${w}x${h} - substituir</text>
</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 70 }).toFile(`public/images/${name}.jpg`);
}
console.log(`${items.length} placeholders gerados`);
