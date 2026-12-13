// Gera o QR code do link de avaliação do Google.
// Uso: node scripts/review-qr.mjs "https://g.page/r/XXXX/review"
// Saída: docs/qr-avaliacao.png e docs/qr-avaliacao.svg (para imprimir no balcão, na nota e no adesivo do aparelho).
import QRCode from "qrcode";

const url = process.argv[2];
if (!url || !/^https:\/\//.test(url)) {
  console.error('Informe o link de avaliação: node scripts/review-qr.mjs "https://g.page/r/XXXX/review"');
  process.exit(1);
}
const opts = { errorCorrectionLevel: "M", margin: 2, color: { dark: "#072c47", light: "#ffffff" } };
await QRCode.toFile("docs/qr-avaliacao.png", url, { ...opts, width: 1024 });
await QRCode.toFile("docs/qr-avaliacao.svg", url, { ...opts, type: "svg" });
console.log("QR gerado em docs/qr-avaliacao.png e docs/qr-avaliacao.svg");
