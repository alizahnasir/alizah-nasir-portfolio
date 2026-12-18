import fs from "fs";
import path from "path";
import canvasPkg from "canvas";

const { createCanvas, Image, ImageData } = canvasPkg;

globalThis.Image = Image;
globalThis.ImageData = ImageData;

const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");

const pdfPath = "C:/Users/ALIZAH/Downloads/Wallet_App_DBMS_Report (1).pdf";
const outDir = "public/projects/wallet";
fs.mkdirSync(outDir, { recursive: true });

const data = new Uint8Array(fs.readFileSync(pdfPath));
const doc = await pdfjs.getDocument({ data, useSystemFonts: true, isEvalSupported: false }).promise;
console.log("pages", doc.numPages);

const pages = [1, 10, 11, 12, 13, 14];
for (const n of pages) {
  if (n > doc.numPages) continue;
  const page = await doc.getPage(n);
  const viewport = page.getViewport({ scale: 2.2 });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  const ctx = canvas.getContext("2d");
  await page.render({ canvasContext: ctx, viewport }).promise;
  const file = n === 1 ? "page-01.png" : `ss-${n}.png`;
  fs.writeFileSync(path.join(outDir, file), canvas.toBuffer("image/png"));
  console.log("wrote", file, Math.round(viewport.width), "x", Math.round(viewport.height));
}
