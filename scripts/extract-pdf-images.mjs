import fs from "fs";
import path from "path";

function extractImages(pdfPath, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const buf = fs.readFileSync(pdfPath);
  let count = 0;

  let i = 0;
  while (i < buf.length) {
    const start = buf.indexOf(Buffer.from([0xff, 0xd8, 0xff]), i);
    if (start < 0) break;
    const end = buf.indexOf(Buffer.from([0xff, 0xd9]), start + 3);
    if (end < 0) break;
    const slice = buf.subarray(start, end + 2);
    if (slice.length > 8000) {
      count += 1;
      const file = path.join(outDir, `img-${String(count).padStart(2, "0")}.jpg`);
      fs.writeFileSync(file, slice);
      console.log(path.basename(outDir), path.basename(file), slice.length);
    }
    i = end + 2;
  }

  i = 0;
  while (i < buf.length) {
    const start = buf.indexOf(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      i,
    );
    if (start < 0) break;
    const iend = buf.indexOf(Buffer.from("IEND"), start);
    if (iend < 0) break;
    const end = iend + 8;
    const slice = buf.subarray(start, end);
    if (slice.length > 8000) {
      count += 1;
      const file = path.join(outDir, `img-${String(count).padStart(2, "0")}.png`);
      fs.writeFileSync(file, slice);
      console.log(path.basename(outDir), path.basename(file), slice.length);
    }
    i = end;
  }

  console.log("total", outDir, count);
}

extractImages(
  "C:/Users/ALIZAH/Downloads/Wallet_App_DBMS_Report (1).pdf",
  "tmp/reports/wallet_imgs",
);
extractImages(
  "C:/Users/ALIZAH/Downloads/FuelGuard Poster (2).pdf",
  "tmp/reports/fuelguard_poster_imgs",
);
